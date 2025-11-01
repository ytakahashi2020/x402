import express from "express";
import { paymentMiddleware } from "x402-express";

const app = express();

// Configure the payment middleware
app.use(
  paymentMiddleware("0x961aea560d4c38b08d9300d8219062fe853c8315", {
    "/premium": {
      price: "$0.10",
      network: "base-sepolia",
      config: {
        description: "Premium content ($0.10)",
      },
    },
    "/super-premium": {
      price: "$0.20",
      network: "base-sepolia",
      config: {
        description: "Super Premium content ($0.20)",
      },
    },
  })
);

// Free route (no payment required)
app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>x402 Test Page</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; }
        button { padding: 15px 30px; margin: 10px; font-size: 16px; border: none; border-radius: 5px; cursor: pointer; }
        .btn-primary { background-color: #007bff; color: white; }
        .btn-secondary { background-color: #6c757d; color: white; }
        .button-container { display: flex; justify-content: center; gap: 20px; margin: 30px 0; }
        h1 { color: #333; }
      </style>
    </head>
    <body>
      <h1>x402 支払いプロトコル テスト</h1>
      <p>x402プロトコルを使用して異なる支払い金額をテストします</p>

      <div class="button-container">
        <a href="/premium">
          <button class="btn-primary">プレミアム会員 ($0.10)</button>
        </a>
        <a href="/super-premium">
          <button class="btn-secondary">スーパープレミアム会員 ($0.20)</button>
        </a>
      </div>
    </body>
    </html>
  `);
});

// Protected routes (payment required)
app.get("/premium", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>プレミアム会員 - アクセス承認</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; }
        .success { color: #28a745; font-size: 24px; margin: 20px 0; }
        .price { color: #6c757d; font-size: 18px; }
        .content { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 15px; margin: 20px 0; }
        .premium-badge { background: #007bff; color: white; padding: 8px 16px; border-radius: 20px; display: inline-block; margin: 10px 0; }
      </style>
    </head>
    <body>
      <h1>✨ プレミアム会員になりました！</h1>
      <div class="success">支払いが確認されました</div>
      <div class="price">プレミアム料金: $0.10</div>
      <div class="premium-badge">PREMIUM MEMBER</div>
      <div class="content">
        <h3>🌟 プレミアム限定コンテンツ</h3>
        <p>プレミアム会員限定の特別なコンテンツにアクセスできます。</p>
        <ul style="text-align: left; max-width: 300px; margin: 0 auto;">
          <li>限定記事の閲覧</li>
          <li>プレミアム動画コンテンツ</li>
          <li>専用サポート</li>
        </ul>
      </div>
      <a href="/">トップページに戻る</a>
    </body>
    </html>
  `);
});

app.get("/super-premium", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>スーパープレミアム会員 - アクセス承認</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; }
        .success { color: #28a745; font-size: 24px; margin: 20px 0; }
        .price { color: #6c757d; font-size: 18px; }
        .content { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; border-radius: 15px; margin: 20px 0; }
        .super-premium-badge { background: linear-gradient(45deg, #FFD700, #FFA500); color: #333; padding: 10px 20px; border-radius: 25px; display: inline-block; margin: 10px 0; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>👑 スーパープレミアム会員になりました！</h1>
      <div class="success">支払いが確認されました</div>
      <div class="price">スーパープレミアム料金: $0.20</div>
      <div class="super-premium-badge">💎 SUPER PREMIUM MEMBER 💎</div>
      <div class="content">
        <h3>🏆 スーパープレミアム限定コンテンツ</h3>
        <p>最高級のスーパープレミアム会員限定の特別なコンテンツです。</p>
        <ul style="text-align: left; max-width: 350px; margin: 0 auto;">
          <li>全ての限定記事・動画へのアクセス</li>
          <li>専用VIPサポート（24時間対応）</li>
          <li>月次限定イベントへの招待</li>
          <li>スーパープレミアム会員限定特典</li>
          <li>優先的な新機能アクセス</li>
        </ul>
      </div>
      <a href="/">トップページに戻る</a>
    </body>
    </html>
  `);
});

app.listen(3000);
