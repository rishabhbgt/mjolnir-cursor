let main = document.querySelector('#main');
let cursor = document.querySelector('#cursor');

// dets -> event ka details 
main.addEventListener('mousemove',function(dets){
    cursor.style.left = dets.x + 'px';
    cursor.style.top = dets.y + 'px';
    cursor.style.transform = "translate(-50%, -50%) rotate(20deg)";
});