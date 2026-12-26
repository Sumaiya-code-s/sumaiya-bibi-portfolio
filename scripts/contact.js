const media= document.querySelector(".contact-media");
const contactList=[{
    id:1,
    icon:"fa-solid fa-phone",
    name:"Phone",
    value: "+923701421474",
    href:"tel:+923701421474",
},{
    id:2,
    icon: "fa-solid fa-envelope",
    name:" E-Mail",
    value: "sumaiyagohar111@gmail.com",
    href:"mailto:sumaiyagohar111@gmail.com"

},{
    id:3,
    icon:"fa-brands fa-github",
    name:"Git-Hub",
    value:"github.com/Sumaiya-code-s",
    href:"https://github.com/Sumaiya-code-s",
},];
const contactContent = contactList.map((ele)=>
{
    return`
    <div class="media" key=${ele?.id}>
    <span>
    <i class="${ele?.icon}">
    </i>
    </span>
    <div class="contact-value">
    <p>${ele?.name}</p>
    <a href=${ele?.href}>
    ${ele?.value}</a>
</div>
    </div>

    

    `;

})
 .join("");


if(media){
    media.innerHTML=contactContent;
}
//send contact message
document.getElementById("contact-form").addEventListener("submit",(event)=>{
    event.preventDefault();

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const phone=document.getElementById("phone").value;
    const message=document.getElementById("message").value;
    if(!name ||!email||!phone||!message){
        return alert("please fill all fields");

    }
    emailjs.send("service_mt5rf5v","template_sf2685g",{
        name,
        email,
        phone,
        message,
    }) .then(() => {
                        alert("form submitted !");
                    }, (error) => {
                        alert("Error");
                        console.log('FAILED...', error);
                    });
});
