var container=document.querySelector('#container')
var btn=document.querySelector('#btn')
count=1
btn.addEventListener('click',()=>{
    let btnObj=document.createElement('button')
    btnObj.innerHTML='button-'+count
    count+=1
    btnObj.addEventListener('click',()=>{
        btnObj.remove()
    })

    container.appendChild(btnObj)
    
    
})