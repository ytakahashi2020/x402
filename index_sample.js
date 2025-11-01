import express from "express";
import { paymentMiddleware } from "x402-express";

const app = express();

// Configure the payment middleware
app.use(
  paymentMiddleware(
    "0x961aea560d4c38b08d9300d8219062fe853c8315",
    {
      "/content-01": {
        price: "$0.10",
        network: "base-sepolia",
        config: {
          description: "Premium content ($0.10)",
        },
      },
      "/content-02": {
        price: "$0.20",
        network: "base-sepolia",
        config: {
          description: "Premium content ($0.20)",
        },
      },
    }
  )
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
        <a href="/content-01">
          <button class="btn-primary">コンテンツA にアクセス ($0.10)</button>
        </a>
        <a href="/content-02">
          <button class="btn-secondary">コンテンツB にアクセス ($0.20)</button>
        </a>
      </div>
    </body>
    </html>
  `);
});

// Protected routes (payment required)
app.get("/content-01", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>コンテンツA - 解除済み</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; }
        .success { color: #28a745; font-size: 24px; margin: 20px 0; }
        .price { color: #6c757d; font-size: 18px; }
        .content { background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <h1>🎉 コンテンツA 解除成功！</h1>
      <div class="success">支払いが確認されました</div>
      <div class="price">支払い金額: $0.10</div>
      <div class="content">
        <h3>プレミアムコンテンツA</h3>
        <p>これは$0.10の価値があるプレミアムコンテンツです。支払いが完了したユーザーのみアクセス可能です。</p>
      </div>
      <a href="/">トップページに戻る</a>
    </body>
    </html>
  `);
});

app.get("/content-02", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>コンテンツB - 解除済み</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; text-align: center; }
        .success { color: #28a745; font-size: 24px; margin: 20px 0; }
        .price { color: #6c757d; font-size: 18px; }
        .content { background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <h1>💎 コンテンツB 解除成功！</h1>
      <div class="success">支払いが確認されました</div>
      <div class="price">支払い金額: $0.20</div>
      <div class="content">
        <h3>プレミアムコンテンツB</h3>
        <p>これは$0.20の価値がある高級プレミアムコンテンツです。より価値のある情報が含まれています！</p>
      </div>
      <a href="/">トップページに戻る</a>
    </body>
    </html>
  `);
});

app.listen(3000);
