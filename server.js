const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const WebSocket = require('ws');
const QRCode = require('qrcode');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.ico':'image/x-icon'};
function getLanIPs(){const out=[];for(const list of Object.values(os.networkInterfaces()))for(const item of list||[])if(item.family==='IPv4'&&!item.internal)out.push(item.address);return [...new Set(out)];}
const server = http.createServer(async (req,res)=>{
  const pathname = new URL(req.url,'http://localhost').pathname;
  if(pathname==='/api/info'){
    const ip=getLanIPs()[0]||'127.0.0.1';
    const controllerUrl=`http://${ip}:${PORT}/?mode=controller`;
    try{const qr=await QRCode.toDataURL(controllerUrl,{width:220,margin:1});res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({controllerUrl,qr,ips:getLanIPs()}));}catch(e){res.writeHead(500);res.end('QR generation failed');}return;
  }
  let file=pathname==='/'?'index.html':decodeURIComponent(pathname).replace(/^\/+/, '');
  const full=path.resolve(ROOT,file);
  if(!full.startsWith(ROOT+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
  fs.readFile(full,(err,data)=>{if(err){res.writeHead(404);res.end('Not found');return;}res.writeHead(200,{'Content-Type':mime[path.extname(full)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);});
});
const wss=new WebSocket.Server({server,path:'/ws'});
wss.on('connection',ws=>{ws.on('message',raw=>{let msg;try{msg=JSON.parse(raw.toString())}catch{return;}if(!msg||msg.type!=='key'||typeof msg.key!=='string'||typeof msg.down!=='boolean')return;const packet=JSON.stringify(msg);for(const peer of wss.clients)if(peer!==ws&&peer.readyState===WebSocket.OPEN)peer.send(packet);});});
server.listen(PORT,'0.0.0.0',()=>{console.log('\n❄ FROSTBITES PHONE CONTROLLER SERVER');console.log(`Laptop game: http://localhost:${PORT}`);for(const ip of getLanIPs())console.log(`Phone controller: http://${ip}:${PORT}/?mode=controller`);console.log('\nKeep this terminal open while playing. Both devices must use the same Wi-Fi.\n');});
