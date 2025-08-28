# 💬 Chat Uygulaması

Express.js ve Socket.io backend'i ile Vite + React frontend'i kullanan gerçek zamanlı chat uygulaması.

## 🚀 Özellikler

- **Gerçek Zamanlı Mesajlaşma**: Socket.io ile anlık mesaj gönderimi
- **Kullanıcı Yönetimi**: Kullanıcı girişi ve online kullanıcı listesi
- **Yazıyor Göstergesi**: Kullanıcılar yazarken "yazıyor..." göstergesi
- **Sistem Mesajları**: Kullanıcı giriş/çıkış bildirimleri
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Modern UI**: Gradient renkler ve güzel animasyonlar

## 🛠️ Teknolojiler

### Backend
- **Express.js**: Web sunucusu
- **Socket.io**: Gerçek zamanlı iletişim
- **CORS**: Cross-origin resource sharing

### Frontend
- **React 18**: Modern React hooks
- **Vite**: Hızlı build tool
- **Socket.io-client**: Frontend socket bağlantısı

## 📦 Kurulum

### 1. Projeyi klonlayın
```bash
git clone <repository-url>
cd chat_app
```

### 2. Bağımlılıkları yükleyin
```bash
# Ana proje bağımlılıkları
npm install

# Frontend bağımlılıkları
cd client
npm install
cd ..
```

### 3. Uygulamayı çalıştırın
```bash
# Hem backend hem frontend'i aynı anda çalıştır
npm run dev

# Veya ayrı ayrı çalıştır:
npm run server    # Backend (port 3000)
npm run client    # Frontend (port 5173)
```

## 🌐 Kullanım

1. Tarayıcınızda `http://localhost:5173` adresine gidin
2. Kullanıcı adınızı girin ve "Giriş Yap" butonuna tıklayın
3. Chat odasına katılın ve mesajlaşmaya başlayın!

## 📁 Proje Yapısı

```
chat_app/
├── server/
│   └── index.js          # Express.js sunucusu ve Socket.io
├── client/
│   ├── src/
│   │   ├── App.jsx       # Ana React bileşeni
│   │   ├── App.css       # Stil dosyası
│   │   └── main.jsx      # React entry point
│   ├── package.json      # Frontend bağımlılıkları
│   └── vite.config.js    # Vite konfigürasyonu
├── package.json          # Ana proje bağımlılıkları
└── README.md
```

## 🔧 API Endpoints

- `GET /api/users` - Online kullanıcı listesi
- `GET /api/health` - Sunucu durumu

## 🔌 Socket.io Events

### Client → Server
- `user_join` - Kullanıcı girişi
- `chat_message` - Mesaj gönderimi
- `typing` - Yazıyor göstergesi

### Server → Client
- `chat_message` - Yeni mesaj
- `user_joined` - Kullanıcı katıldı
- `user_left` - Kullanıcı ayrıldı
- `users_updated` - Kullanıcı listesi güncellendi
- `user_typing` - Kullanıcı yazıyor

## 🎨 Özelleştirme

### Renk Teması
`client/src/App.css` dosyasındaki CSS değişkenlerini düzenleyerek renk temasını değiştirebilirsiniz:

```css
/* Ana gradient renkler */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Port Ayarları
- Backend port: `server/index.js` dosyasında `PORT` değişkeni
- Frontend port: `client/vite.config.js` dosyasında `server.port`

## 🚀 Production

Production için build alın:

```bash
# Frontend build
npm run build

# Backend'i production modunda çalıştır
NODE_ENV=production npm run server
```

## 📱 Responsive Tasarım

Uygulama mobil cihazlarda da mükemmel çalışır:
- Mobilde sidebar üstte görünür
- Mesajlar mobil ekranlara uygun boyutlarda
- Touch-friendly butonlar ve input'lar

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🆘 Sorun Giderme

### Port çakışması
Eğer port 3000 veya 5173 kullanımdaysa, ilgili dosyalarda port numaralarını değiştirin.

### Socket bağlantı hatası
Frontend'in backend'e bağlanamadığından emin olun. Backend'in çalıştığından ve doğru portta dinlediğinden emin olun.

### CORS hatası
`server/index.js` dosyasındaki CORS ayarlarını kontrol edin.

---

**Not**: Bu uygulama geliştirme amaçlıdır. Production kullanımı için güvenlik önlemleri eklenmelidir. 