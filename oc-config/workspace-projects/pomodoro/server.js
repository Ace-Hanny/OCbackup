const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 9999;
const DATA_FILE = path.join(__dirname, 'pomodoro-data.json');

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const server = http.createServer((req, res) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(200, corsHeaders);
    res.end();
    return;
  }

  // GET /data - 获取番茄钟数据
  if (req.method === 'GET' && req.url === '/data') {
    res.writeHead(200, { 'Content-Type': 'application/json', ...corsHeaders });
    
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf-8');
      res.end(data);
    } else {
      res.end(JSON.stringify({ records: [] }));
    }
    return;
  }

  // POST /complete - 记录番茄钟完成
  if (req.method === 'POST' && req.url === '/complete') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const record = JSON.parse(body);
        record.timestamp = new Date().toISOString();
        
        // 读取现有数据
        let data = { records: [] };
        if (fs.existsSync(DATA_FILE)) {
          data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
        }
        
        // 添加新记录
        data.records.push(record);
        
        // 只保留最近 100 条记录
        if (data.records.length > 100) {
          data.records = data.records.slice(-100);
        }
        
        // 写入文件
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
        
        console.log(`[${new Date().toISOString()}] 番茄钟完成: ${record.taskName}`);
        
        res.writeHead(200, { 'Content-Type': 'application/json', ...corsHeaders });
        res.end(JSON.stringify({ success: true, record }));
      } catch (err) {
        console.error('Error:', err);
        res.writeHead(400, { 'Content-Type': 'application/json', ...corsHeaders });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  // POST /clear - 清空数据
  if (req.method === 'POST' && req.url === '/clear') {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ records: [] }));
    res.writeHead(200, { 'Content-Type': 'application/json', ...corsHeaders });
    res.end(JSON.stringify({ success: true }));
    return;
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'application/json', ...corsHeaders });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`🍅 番茄钟服务运行在 http://localhost:${PORT}`);
  console.log(`数据文件: ${DATA_FILE}`);
});
