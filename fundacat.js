document.getElementById('transition-link').addEventListener('click', function(e){
    e.preventDefault();

    const destination =this.href;
     const overlay =document.getElementById('loading-overlay');
     overlay.style.display='flex';
     setTimeout(() => {
        window.location.href=destination;
        
     },500);
     window.onpageshow =function(event){
         if(event.persisted){
             this.document.getElementById('loading-overlay'.style.display='none')
         }
     };
}); 