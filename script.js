const canvas =
document.querySelector("#image-canvas");


const ctx =
canvas.getContext("2d");


const input =
document.querySelector("#image-input");


let image = null;



let filters={

brightness:{
value:100,
unit:"%"
},

contrast:{
value:100,
unit:"%"
},

saturation:{
value:100,
unit:"%"
},

hue:{
value:0,
unit:"deg"
},

blur:{
value:0,
unit:"px"
},

gray:{
value:0,
unit:"%"
},

sepia:{
value:0,
unit:"%"
},

opacity:{
value:100,
unit:"%"
},

invert:{
value:0,
unit:"%"

}

};





input.addEventListener("change",e=>{


let file=e.target.files[0];


image=new Image();


image.onload=()=>{


canvas.width=image.width;

canvas.height=image.height;


applyFilters();


}


image.src=
URL.createObjectURL(file);


});





function createFilters(){


let box=document.querySelector(".filters");


Object.keys(filters).forEach(key=>{


let div=document.createElement("div");


div.innerHTML=`

<label>${key}</label>

<input 
type="range"
min="0"
max="200"
value="${filters[key].value}"
data-name="${key}"
>


`;


box.appendChild(div);



div.querySelector("input")
.addEventListener("input",e=>{


filters[key].value=e.target.value;


applyFilters();


});



});


}


createFilters();







function applyFilters(){


if(!image)return;



ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);



ctx.filter=`

brightness(${filters.brightness.value}%)

contrast(${filters.contrast.value}%)

saturate(${filters.saturation.value}%)

hue-rotate(${filters.hue.value}deg)

blur(${filters.blur.value}px)

grayscale(${filters.gray.value}%)

sepia(${filters.sepia.value}%)

opacity(${filters.opacity.value}%)

invert(${filters.invert.value}%)

`;



ctx.drawImage(
image,
0,
0,
canvas.width,
canvas.height
);


}






document.querySelector("#reset-btn")
.onclick=()=>{


Object.keys(filters).forEach(k=>{


filters[k].value =
(k=="opacity") ? 100 :
(k=="brightness"||
k=="contrast"||
k=="saturation")?100:0;


});



document.querySelector(".filters").innerHTML="";

createFilters();

applyFilters();

}







document.querySelector("#download-btn")
.onclick=()=>{


let link=document.createElement("a");


link.download="edited-image.png";


link.href=canvas.toDataURL();


link.click();


}







function preset(type){


if(type=="dramatic"){

filters.contrast.value=150;

filters.saturation.value=130;

}



if(type=="vintage"){

filters.sepia.value=60;

filters.saturation.value=70;

}



if(type=="old"){

filters.gray.value=80;

}



if(type=="cyber"){

filters.hue.value=180;

filters.saturation.value=160;

}



if(type=="warm"){

filters.sepia.value=40;

filters.brightness.value=120;

}



if(type=="cool"){

filters.hue.value=220;

}



applyFilters();


}