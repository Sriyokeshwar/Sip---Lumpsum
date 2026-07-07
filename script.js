/* ===========================================
        MOBILE MENU
=========================================== */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("show");

    });

}

/* ===========================================
        PARTICLE BACKGROUND
=========================================== */

const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

const particles = [];

const particleCount =
window.innerWidth < 768 ? 20 : 80;

class Particle{

    constructor(){

        this.x=Math.random()*canvas.width;

        this.y=Math.random()*canvas.height;

        this.size=Math.random()*3+1;

        this.speedX=(Math.random()-.5)*2;

        this.speedY=(Math.random()-.5)*2;

        this.opacity=Math.random()*.5+.2;

        this.color=
        `hsla(${Math.random()*60+190},
        70%,60%,${this.opacity})`;

    }

    update(){

        this.x+=this.speedX;

        this.y+=this.speedY;

        const dx=mouseX-this.x;

        const dy=mouseY-this.y;

        const distance=
        Math.sqrt(dx*dx+dy*dy);

        if(distance<150){

            const angle=
            Math.atan2(dy,dx);

            this.speedX-=
            Math.cos(angle)*0.15;

            this.speedY-=
            Math.sin(angle)*0.15;

        }

        if(this.x<0||
        this.x>canvas.width){

            this.speedX*=-1;

        }

        if(this.y<0||
        this.y>canvas.height){

            this.speedY*=-1;

        }

    }

    draw(){

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2
        );

        ctx.fillStyle=this.color;

        ctx.fill();

    }

}

function initParticles(){

    particles.length=0;

    for(let i=0;i<particleCount;i++){

        particles.push(
            new Particle()
        );

    }

}

function animateParticles(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    requestAnimationFrame(
        animateParticles
    );

}

window.addEventListener(
"mousemove",

e=>{

    mouseX=e.clientX;

    mouseY=e.clientY;

});

window.addEventListener(

"resize",

()=>{

    canvas.width=
    window.innerWidth;

    canvas.height=
    window.innerHeight;

    initParticles();

});

initParticles();

animateParticles();

/* ===========================================
        FORMAT CURRENCY
=========================================== */

function formatCurrency(value){

    return "₹" +
    Number(value).toLocaleString("en-IN",{
        minimumFractionDigits:2,
        maximumFractionDigits:2
    });

}

/* ===========================================
        ANIMATE NUMBER
=========================================== */

function animateValue(id,endValue){

    const input=document.getElementById(id);

    if(!input) return;

    let start=0;

    const duration=800;

    const increment=endValue/(duration/16);

    function update(){

        start+=increment;

        if(start>=endValue){

            input.value=formatCurrency(endValue);

            return;

        }

        input.value=formatCurrency(start);

        requestAnimationFrame(update);

    }

    update();

}

/* ===========================================
        SIP CALCULATOR
=========================================== */

function calculateSIP(){

    const year=
    parseInt(document.getElementById("year").value)||0;

    const mon=
    parseInt(document.getElementById("mon").value)||0;

    const invt=
    parseFloat(document.getElementById("invt").value)||0;

    const pert=
    parseFloat(document.getElementById("pert").value)||0;

    const totalMonths=(year*12)+mon;

    const monthlyRate=(pert/12)/100;

    let total=0;

    if(monthlyRate===0){

        total=invt*totalMonths;

    }

    else{

        total=
        invt*
        (
            (
            Math.pow(
            1+monthlyRate,
            totalMonths
            )-1
            )
            /
            monthlyRate
        )
        *
        (1+monthlyRate);

    }

    const invested=invt*totalMonths;

    const gain=total-invested;

    document
    .getElementById("results")
    .classList.add("show");

    animateValue(
        "inamResult",
        invested
    );

    animateValue(
        "gainResult",
        gain
    );

    animateValue(
        "sumResult",
        total
    );

    drawPieChart(
        invested,
        gain,
        "pieChart"
    );

    drawLineChart(
        invested,
        total,
        totalMonths,
        "lineChart"
    );

}

/* ===========================================
        LUMPSUM
=========================================== */

function calculateLumpsum(){

    const year=
    parseInt(
    document.getElementById(
    "lump_year").value)||0;

    const mon=
    parseInt(
    document.getElementById(
    "lump_mon").value)||0;

    const invt=
    parseFloat(
    document.getElementById(
    "lump_invt").value)||0;

    const pert=
    parseFloat(
    document.getElementById(
    "lump_pert").value)||0;

    const months=
    year*12+mon;

    const monthlyRate=
    (pert/12)/100;

    let total=invt;

    if(monthlyRate>0){

        total=
        invt*
        Math.pow(
        1+monthlyRate,
        months);

    }

    const gain=
    total-invt;

    document
    .getElementById(
    "lumpsum_results")
    .classList.add("show");

    animateValue(
        "lump_inamResult",
        invt
    );

    animateValue(
        "lump_gainResult",
        gain
    );

    animateValue(
        "lump_sumResult",
        total
    );

    drawPieChart(
        invt,
        gain,
        "pieChartLump"
    );

    drawLineChart(
        invt,
        total,
        months,
        "lineChartLump"
    );

}

/* ===========================================
        PIE CHART
=========================================== */

function drawPieChart(invested,gain,canvasId){

    const canvas=document.getElementById(canvasId);

    if(!canvas) return;

    const ctx=canvas.getContext("2d");

    ctx.clearRect(0,0,canvas.width,canvas.height);

    const total=invested+gain;

    if(total<=0){

        ctx.fillStyle="#666";

        ctx.font="18px Arial";

        ctx.textAlign="center";

        ctx.fillText(
            "No Data",
            canvas.width/2,
            canvas.height/2
        );

        return;

    }

    const cx=canvas.width/2;

    const cy=canvas.height/2;

    const radius=110;

    const investedAngle=(invested/total)*Math.PI*2;

    let current=0;

    function animate(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        current+=0.04;

        if(current>1) current=1;

        /* Invested */

        ctx.beginPath();

        ctx.moveTo(cx,cy);

        ctx.fillStyle="#088395";

        ctx.arc(
            cx,
            cy,
            radius,
            0,
            investedAngle*current
        );

        ctx.fill();

        /* Returns */

        ctx.beginPath();

        ctx.moveTo(cx,cy);

        ctx.fillStyle="#4CAF50";

        ctx.arc(
            cx,
            cy,
            radius,
            investedAngle*current,
            Math.PI*2*current
        );

        ctx.fill();

        /* Center Circle */

        ctx.beginPath();

        ctx.fillStyle="white";

        ctx.arc(
            cx,
            cy,
            48,
            0,
            Math.PI*2
        );

        ctx.fill();

        /* Labels */

        ctx.fillStyle="#222";

        ctx.font="bold 15px Arial";

        ctx.textAlign="center";

        ctx.fillText(
            "Invested",
            cx,
            cy-4
        );

        ctx.font="13px Arial";

        ctx.fillText(
            "vs Returns",
            cx,
            cy+18
        );

        /* Legend */

        ctx.fillStyle="#088395";

        ctx.fillRect(15,20,15,15);

        ctx.fillStyle="#222";

        ctx.fillText(
            "Invested",
            85,
            32
        );

        ctx.fillStyle="#4CAF50";

        ctx.fillRect(15,50,15,15);

        ctx.fillStyle="#222";

        ctx.fillText(
            "Returns",
            78,
            62
        );

        if(current<1){

            requestAnimationFrame(animate);

        }

    }

    animate();

}

/* ===========================================
        LINE CHART
=========================================== */

function drawLineChart(invested,total,months,canvasId){

    const canvas=document.getElementById(canvasId);

    if(!canvas) return;

    const ctx=canvas.getContext("2d");

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const w=canvas.width;

    const h=canvas.height;

    const pad=40;

    /* Axes */

    ctx.beginPath();

    ctx.strokeStyle="#ddd";

    ctx.moveTo(pad,pad);

    ctx.lineTo(pad,h-pad);

    ctx.lineTo(w-pad,h-pad);

    ctx.stroke();

    /* Labels */

    ctx.fillStyle="#444";

    ctx.font="12px Arial";

    ctx.fillText("0",18,h-pad);

    ctx.fillText(
        months+" M",
        w-pad-20,
        h-pad+20
    );

    let progress=0;

    function animate(){

        ctx.clearRect(0,0,w,h);

        /* Draw Axes */

        ctx.beginPath();

        ctx.strokeStyle="#ddd";

        ctx.moveTo(pad,pad);

        ctx.lineTo(pad,h-pad);

        ctx.lineTo(w-pad,h-pad);

        ctx.stroke();

        ctx.beginPath();

        ctx.strokeStyle="#088395";

        ctx.lineWidth=3;

        for(let i=0;i<=months*progress;i++){

            const x=
            pad+
            (i/months)*
            (w-pad*2);

            const value=
            invested+
            (total-invested)
            *
            (i/months);

            const y=
            (h-pad)
            -
            (
            (value-invested)
            /
            (total-invested||1)
            )
            *
            (h-pad*2);

            if(i===0){

                ctx.moveTo(x,y);

            }

            else{

                ctx.lineTo(x,y);

            }

        }

        ctx.stroke();

        progress+=0.02;

        if(progress<=1){

            requestAnimationFrame(animate);

        }

    }

    animate();

}

/* ===========================================
        ENTER KEY
=========================================== */

document
.getElementById("sipForm")
.addEventListener("submit",e=>{

    e.preventDefault();

    calculateSIP();

});

document
.getElementById("lumsumForm")
.addEventListener("submit",e=>{

    e.preventDefault();

    calculateLumpsum();

});

/* Enter Key */

document.querySelectorAll("input")
.forEach(input=>{

    input.addEventListener(
    "keypress",

    e=>{

        if(e.key==="Enter"){

            e.preventDefault();

            if(
            input.closest("#sip")
            ){

                calculateSIP();

            }

            if(
            input.closest("#lumpsum")
            ){

                calculateLumpsum();

            }

        }

    });

});

/* ===========================================
        END
=========================================== */

console.log(
"SIP & LumpSum Calculator Loaded Successfully."
);