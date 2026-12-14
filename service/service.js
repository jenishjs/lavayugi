var http = require('http');
var path = '/api/v2/applications/IkWsFHtOY9.Stremio';
var server = http.createServer(function(req,res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  res.setHeader('Access-Control-Allow-Private-Network','true');
  res.setHeader('Content-Type','application/json');
  function reply(code,data){if(!res.writableEnded){res.statusCode=code;res.end(JSON.stringify(data));}}
  if(req.method==='OPTIONS'){res.statusCode=204;return res.end();}
  if(req.url==='/health'&&req.method==='GET')return reply(200,{service:'lavayugi',version:'1.4.0'});
  if(!((req.url==='/status'&&req.method==='GET')||(req.url==='/launch'&&req.method==='POST')))return reply(404,{error:'Unknown route'});
  var upstream=http.request({hostname:'127.0.0.1',port:8001,path:path,method:req.method,headers:{'Content-Length':0}},function(r){var body='';r.on('data',function(c){body+=c;});r.on('end',function(){reply(200,{status:r.statusCode,body:body});});});
  upstream.setTimeout(6000,function(){upstream.destroy(new Error('Samsung API timeout'));});
  upstream.on('error',function(e){reply(502,{error:e.message});});upstream.end();
});
server.on('error',function(e){console.log('Lavayugi helper: '+e.message);});
server.listen(8094,'127.0.0.1');
