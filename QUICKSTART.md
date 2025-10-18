# Quick Start Guide - YOLO v11 Integration

## 🚀 Get Started in 5 Minutes

### Step 1: Start the Backend (Terminal 1)

```bash
# Navigate to backend
cd backend

# Create virtual environment (first time only)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies (first time only)
pip install -r requirements.txt

# Copy environment file (first time only)
cp .env.example .env

# Start the backend server
python main.py
```

**Expected output**:
```
INFO:     Starting SecureView AI Backend...
INFO:     Loading YOLO model: yolov8n.pt
INFO:     YOLO model loaded successfully
INFO:     Starting camera camera-1...
INFO:     Starting camera camera-2...
INFO:     Starting camera camera-3...
INFO:     Starting camera camera-4...
INFO:     Backend started successfully!
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 2: Start the Frontend (Terminal 2)

```bash
# In project root
cd ..

# Copy environment file (first time only)
cp .env.example .env

# Add backend URL to .env
echo "VITE_BACKEND_URL=http://localhost:8000" >> .env

# Start frontend
npm run dev
```

**Expected output**:
```
  VITE v7.1.14  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open the Application

1. Open browser: `http://localhost:5173`
2. Login with your credentials
3. Navigate to **"Cámaras"** page
4. You should see 4 live camera feeds with real-time detections!

## ✅ Verify It's Working

### Check Backend

```bash
# Health check
curl http://localhost:8000/

# Should return:
# {"status":"online","service":"SecureView AI Backend","version":"1.0.0","model":"yolov8n.pt"}

# Check cameras
curl http://localhost:8000/api/cameras

# Check detections
curl http://localhost:8000/api/cameras/camera-1/detections
```

### Check Frontend

1. **Camera Feeds**: Should show live video streams
2. **Detection Overlays**: Bounding boxes with Track IDs
3. **FPS Counter**: Should show ~15-30 FPS
4. **Active Detections**: List at bottom of each feed
5. **WebSocket Status**: Check browser console for "WebSocket connected"

## 🎯 What You Should See

### Camera View
- ✅ Live video stream from YouTube
- ✅ Bounding boxes around detected objects
- ✅ Labels showing: `person #1 (95%)`
- ✅ Track IDs that persist across frames
- ✅ FPS counter in top-right
- ✅ Active detections list at bottom

### Alerts Page
- ✅ Automatic alerts being created
- ✅ Incident IDs (INC-2025-001, etc.)
- ✅ Track IDs in alert descriptions
- ✅ Severity levels (High, Medium, Low)
- ✅ Real-time updates

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'ultralytics'`

**Solution**:
```bash
cd backend
pip install -r requirements.txt
```

---

**Problem**: YOLO model download is slow

**Solution**: This is normal on first run. The model (~6MB) will be cached for future use.

---

**Problem**: YouTube stream errors

**Solution**:
```bash
pip install --upgrade yt-dlp
```

### Frontend Issues

**Problem**: WebSocket connection failed

**Solution**: Make sure backend is running on port 8000:
```bash
curl http://localhost:8000/
```

---

**Problem**: No detections showing

**Solution**: Check browser console for errors. Verify WebSocket connection:
```javascript
// In browser console
ws = new WebSocket('ws://localhost:8000/ws/camera/camera-1')
```

---

**Problem**: Blank camera feeds

**Solution**: 
1. Check backend logs for YouTube stream errors
2. Try accessing stream directly: `http://localhost:8000/api/cameras/camera-1/stream`

## 📊 Performance Tips

### For Better FPS

1. **Use GPU** (if available):
   ```bash
   pip install torch torchvision --index-url https://download.pytorch.org/whl/cu118
   ```

2. **Use smaller model**:
   Edit `backend/.env`:
   ```env
   YOLO_MODEL=yolov8n.pt  # Fastest
   ```

3. **Reduce cameras**:
   Comment out cameras in `backend/app/services/camera_manager.py`

### For Better Accuracy

1. **Use larger model**:
   ```env
   YOLO_MODEL=yolov8m.pt  # More accurate
   ```

2. **Adjust confidence**:
   ```env
   CONFIDENCE_THRESHOLD=0.3  # Lower = more detections
   ```

## 🎓 Next Steps

1. ✅ **Basic Setup** - You're here!
2. 📝 **Configure Firebase** - See `FIREBASE_SETUP.md`
3. 🎨 **Customize Alerts** - See `ALERT_TYPES.md`
4. 🚀 **Deploy to Production** - See `YOLO_INTEGRATION.md`

## 📚 Documentation

- **Full Integration Guide**: `YOLO_INTEGRATION.md`
- **Backend API**: `backend/README.md`
- **Firebase Setup**: `FIREBASE_SETUP.md`
- **Alert Configuration**: `ALERT_TYPES.md`
- **Implementation Details**: `IMPLEMENTATION.md`

## 🆘 Getting Help

1. Check backend logs: `backend/logs/` (if logging enabled)
2. Check browser console for frontend errors
3. Review documentation files
4. Contact development team

## 🎉 Success!

If you see:
- ✅ 4 camera feeds with live video
- ✅ Bounding boxes with Track IDs
- ✅ FPS counter showing 15-30 FPS
- ✅ Detections list updating in real-time
- ✅ Alerts being created in Firebase

**Congratulations! Your YOLO v11 detection system is working!** 🎊

---

**Need Help?** Check the troubleshooting section or review the full documentation.
