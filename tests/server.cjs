const handler = require('serve-handler')
const http = require('node:http')
process.chdir(require('node:path').resolve(__dirname,'..'))
http.createServer((req,res)=>{
  req.url=req.url.replace(/\/(?=\?|$)/,'/index.html')
  return handler(req,res,{public:'.',cleanUrls:false,directoryListing:false})
}).listen(5693,'127.0.0.1')
