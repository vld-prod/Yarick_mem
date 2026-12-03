import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const args=process.argv.slice(2),port=Number(args[args.indexOf('--port')+1])||3000;
const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.jpeg':'image/jpeg'};
http.createServer(async(req,res)=>{try{const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403).end();return}const file=path===root?resolve(root,'index.html'):path;const data=await readFile(file);res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'}).end(data)}catch{res.writeHead(404).end('Not found')}}).listen(port,'0.0.0.0',()=>console.log(`http://localhost:${port}`));
