const viewer=document.querySelector('#viewer'),viewerImage=document.querySelector('#viewer-image'),caption=document.querySelector('#viewer-caption');
const sceneNames={puzzle:'Every move steals the show.',garden:'Rare Moondew Crown, in the greenhouse.',freeze:'Fox casts a full-screen frost effect.',posters:'Our First Show — a poster from the troupe’s collection.',boss:'The Forest Boss, second phase.',town:'A little theater town to come home to.'};
document.querySelectorAll('[data-image]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.image;viewerImage.src=`assets/${id}-original.png`;viewerImage.alt=sceneNames[id];caption.textContent=sceneNames[id];viewer.showModal();}));
document.querySelector('.viewer-close')?.addEventListener('click',()=>viewer.close());
viewer?.addEventListener('click',event=>{if(event.target===viewer)viewer.close();});
