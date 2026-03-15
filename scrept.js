const videoElement = document.getElementById('video');
const keyboard = document.getElementById('keyboard');

const hands = new Hands({
  locateFile: (file) => https//cdn.jsdelivr.net/npm/@mediapipe/hands/${file}
});

hands.setOptions({
  maxNumHands: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7
});

hands.onResults(onResults);

const camera = new Camera(videoElement, {
  onFrame: async () => { await hands.send({image: videoElement}); },
  width: 640,
  height: 480
});
camera.start();

function countFingers(landmarks) {
  let count = 0;
  if(!landmarks) return 0;

  // نفحص 4 أصابع فقط بدون الإبهام
  if(landmarks[8].y < landmarks[6].y) count++; // السبابة
  if(landmarks[12].y < landmarks[10].y) count++; // الوسطى
  if(landmarks[16].y < landmarks[14].y) count++; // البنصر
  if(landmarks[20].y < landmarks[18].y) count++; // الخنصر
  return count;
}

function onResults(results) {
  if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
    keyboard.style.display = 'none';
    return;
  }
  const landmarks = results.multiHandLandmarks[0];
  const fingers = countFingers(landmarks);

  if(fingers === 4) { 
    keyboard.style.display = 'block'; // يد مفتوحة = اظهار الكيبورد
  } else {
    keyboard.style.display = 'none';
  }

  // مثال: إصبعين مرفوعين = console log "فتح تطبيق"
  if(fingers === 2) {
    console.log('إيماءة إصبعين: نفذ أمر فتح تطبيق');
  }
}