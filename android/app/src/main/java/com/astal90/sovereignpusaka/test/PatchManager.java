package com.astal90.sovereignpusaka.test;

import android.content.Context;
import android.util.Log;
import android.webkit.MimeTypeMap;
import android.webkit.WebResourceResponse;
import androidx.webkit.WebViewAssetLoader;
import org.json.*;
import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;

/** Game assets only. APK binary updates require a separately signed Android installer. */
public final class PatchManager {
  static final String HOST="https://astal90.github.io/sovereign-pusaka/";
  final Context ctx; final File root;
  volatile File activeDir;
  volatile Map<String,String> activeHashes=new HashMap<>();
  public PatchManager(Context c){ctx=c.getApplicationContext();root=new File(ctx.getFilesDir(),"game-patches");loadActive();}
  static boolean safe(String p){
    if(p==null||p.length()>240||p.startsWith("/")||p.contains("\\")||p.contains("//")||!p.matches("[A-Za-z0-9_./+-]+"))return false;
    for(String s:p.split("/"))if(s.isEmpty()||s.startsWith(".")||s.equals(".."))return false;
    return true;
  }
  static byte[] read(InputStream in,int max)throws IOException {
    ByteArrayOutputStream out=new ByteArrayOutputStream();byte[] b=new byte[8192];int n;
    while((n=in.read(b))!=-1){if(out.size()+n>max)throw new IOException("Manifest limit");out.write(b,0,n);}
    return out.toByteArray();
  }
  static JSONObject json(InputStream in)throws Exception{return new JSONObject(new String(read(in,3*1024*1024),StandardCharsets.UTF_8));}
  static String hash(File f)throws Exception{
    MessageDigest d=MessageDigest.getInstance("SHA-256");
    try(InputStream in=new FileInputStream(f)){byte[] b=new byte[65536];int n;while((n=in.read(b))!=-1)d.update(b,0,n);}
    StringBuilder s=new StringBuilder();for(byte b:d.digest())s.append(String.format(Locale.ROOT,"%02x",b&255));return s.toString();
  }
  static void clean(File f){if(!f.exists())return;if(f.isDirectory()){File[] a=f.listFiles();if(a!=null)for(File c:a)clean(c);}f.delete();}
  static Map<String,String> validate(JSONObject j)throws Exception{
    if(j.getInt("schema")!=1||!HOST.equals(j.getString("filesBase")))throw new IOException("Untrusted patch manifest");
    JSONArray a=j.getJSONArray("files");if(a.length()<4||a.length()>10000)throw new IOException("Invalid file count");
    Map<String,String> m=new HashMap<>();
    for(int i=0;i<a.length();i++){JSONObject e=a.getJSONObject(i);String p=e.getString("p"),h=e.getString("h");
      long size=e.getLong("s");if(!safe(p)||!h.matches("[a-f0-9]{64}")||size<0||size>100L*1024*1024||m.put(p,h)!=null)throw new IOException("Invalid patch entry");}
    for(String k:new String[]{"index.html","online.js","online-config.js","supabase.js"})if(!m.containsKey(k))throw new IOException("Missing core asset");
    return m;
  }
  static JSONObject fetchManifest()throws Exception{
    HttpURLConnection c=connect(HOST+"autopatch/latest.json");
    try(InputStream in=c.getInputStream()){return json(in);}finally{c.disconnect();}
  }
  static HttpURLConnection connect(String path)throws Exception{
    URL u=new URL(path);if(!u.getProtocol().equals("https")||!u.getHost().equals("astal90.github.io"))throw new IOException("Untrusted patch URL");
    HttpURLConnection c=(HttpURLConnection)u.openConnection();c.setInstanceFollowRedirects(false);c.setConnectTimeout(4000);c.setReadTimeout(12000);c.setUseCaches(false);
    if(c.getResponseCode()!=200){int code=c.getResponseCode();c.disconnect();throw new IOException("Patch site HTTP "+code);}return c;
  }
  void loadActive(){
    try{
      File f=new File(root,"active.json");if(!f.isFile())return;
      JSONObject j;try(InputStream in=new FileInputStream(f)){j=json(in);}
      long v=j.getLong("v");File dir=new File(root,"v"+v);
      if(dir.isDirectory()){Map<String,String> hashes=validate(j);activeHashes=hashes;activeDir=dir;}
    }catch(Exception e){activeDir=null;activeHashes=new HashMap<>();}
  }
  static void copy(InputStream in,File target,long max)throws Exception{
    File parent=target.getParentFile();if(!parent.isDirectory()&&!parent.mkdirs())throw new IOException("Cannot create patch folder");
    long count=0;try(OutputStream out=new FileOutputStream(target)){byte[] b=new byte[65536];int n;
      while((n=in.read(b))!=-1){count+=n;if(count>max)throw new IOException("Patch too large");out.write(b,0,n);}
    }
    if(count!=max)throw new IOException("Incomplete patch download");
  }
  /** Blocking worker-thread call, may download web game assets. Current game remains intact on failure. */
  public boolean prepare(){
    File staging=null;
    try{
      JSONObject bundled;try(InputStream in=ctx.getAssets().open("www/version.json")){bundled=json(in);}
      long installed=bundled.getLong("v");if(activeDir!=null)installed=Math.max(installed,Long.parseLong(activeDir.getName().substring(1)));
      JSONObject latest=fetchManifest();Map<String,String> hashes=validate(latest);
      long next=latest.getLong("v");if(next<=installed||latest.optInt("minAppVersionCode",0)>BuildConfig.VERSION_CODE)return false;
      Map<String,String> base=new HashMap<>();JSONArray original=bundled.getJSONArray("files");
      for(int i=0;i<original.length();i++){JSONObject e=original.getJSONObject(i);base.put(e.getString("p"),e.getString("h"));}
      if(!root.isDirectory()&&!root.mkdirs())throw new IOException("Patch storage unavailable");
      staging=new File(root,"stage-"+next);clean(staging);if(!staging.mkdirs())throw new IOException("No patch storage");
      JSONArray files=latest.getJSONArray("files");
      for(int i=0;i<files.length();i++){if(Thread.currentThread().isInterrupted())throw new IOException("Update skipped");JSONObject e=files.getJSONObject(i);String p=e.getString("p"),h=e.getString("h");
        long size=e.getLong("s");if(h.equals(base.get(p)))continue;
        File dst=new File(staging,p);if(!dst.getCanonicalPath().startsWith(staging.getCanonicalPath()+File.separator))throw new IOException("Unsafe path");
        File old=activeDir==null?null:new File(activeDir,p);
        if(old!=null&&old.isFile()&&h.equals(activeHashes.get(p))&&old.length()==size&&h.equals(hash(old))){
          try(InputStream in=new FileInputStream(old)){copy(in,dst,size);}
        }else{HttpURLConnection c=connect(HOST+p);
          try(InputStream in=c.getInputStream()){copy(in,dst,size);}finally{c.disconnect();}
        }
        if(!h.equals(hash(dst)))throw new IOException("Patch checksum mismatch");
      }
      if(Thread.currentThread().isInterrupted())throw new IOException("Update skipped");
      File complete=new File(root,"v"+next);clean(complete);
      if(!staging.renameTo(complete))throw new IOException("Unable to activate patch");staging=null;
      File pointerNew=new File(root,"active.next");
      try(FileOutputStream out=new FileOutputStream(pointerNew)){out.write(latest.toString().getBytes(StandardCharsets.UTF_8));out.getFD().sync();}
      if(!pointerNew.renameTo(new File(root,"active.json")))throw new IOException("Cannot commit patch version");
      activeHashes=hashes;activeDir=complete;return true;
    }catch(Exception e){Log.w("SovereignPatch","Offline/bad update: using installed game",e);return false;}
    finally{if(staging!=null)clean(staging);}
  }
  public WebViewAssetLoader.PathHandler overlay(){
    final File snapshotDir=activeDir;
    final Map<String,String> snapshotHashes=activeHashes;
    return path -> {
      if(path==null||!path.startsWith("www/"))return null;
      String rel=path.substring(4);File dir=snapshotDir;
      if(dir==null||!safe(rel)||!snapshotHashes.containsKey(rel))return null;
      File f=new File(dir,rel);if(!f.isFile())return null;
      try{
        String ext=rel.contains(".")?rel.substring(rel.lastIndexOf('.')+1).toLowerCase(Locale.ROOT):"";
        String mime=MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
        if(ext.equals("js"))mime="text/javascript";
        if(ext.equals("woff2"))mime="font/woff2";
        if(mime==null)mime="application/octet-stream";
        return new WebResourceResponse(mime,"UTF-8",new FileInputStream(f));
      }catch(Exception e){return null;}
    };
  }
}
