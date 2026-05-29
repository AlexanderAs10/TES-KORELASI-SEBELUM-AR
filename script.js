const slider = document.getElementById("zSlider");
const zValue = document.getElementById("zValue");
const result = document.getElementById("result");
const alphaSelect = document.getElementById("alphaSelect");
const zDisplay = document.getElementById("zDisplay");
const zTable = document.getElementById("zTable");
const testType = document.getElementById("testType");
const viewMode = document.getElementById("viewMode");
const methodType = document.getElementById("methodType");
const manualInput = document.getElementById("manualInput");
const decisionOutput = document.getElementById("decisionOutput");

const hitungLabel = document.getElementById("hitungLabel");
const tabelLabel = document.getElementById("tabelLabel");
const sliderLabel = document.getElementById("sliderLabel");

// =========================
// DISTRIBUSI NORMAL
// =========================

function normalDistribution(x) {

  return (
    (1 / Math.sqrt(2 * Math.PI)) *
    Math.exp(-0.5 * x * x)
  );

}

// =========================
// GENERATE CURVE
// =========================

function generateCurve() {

  let zCritical = parseFloat(alphaSelect.value);

  let mode = testType.value;

 let currentView = viewMode.value;

let method = methodType.value;

let z = parseFloat(slider.value);

  zValue.innerText = z.toFixed(2);

zDisplay.innerText = z.toFixed(2);

zTable.innerText = zCritical;

manualInput.value = z.toFixed(2);

if(method === "z"){

  hitungLabel.innerText = "Z Hitung :";
  tabelLabel.innerText = "Z Tabel :";
  sliderLabel.innerText = "Nilai Z Hitung";

}

if(method === "f"){

  hitungLabel.innerText = "F Hitung :";
  tabelLabel.innerText = "F Tabel :";
  sliderLabel.innerText = "Nilai F Hitung";

}

if(method === "corr"){
  alphaSelect.disabled = true;
testType.disabled = true;


  hitungLabel.innerText = "Koefisien :";
  tabelLabel.innerText = "Kategori :";
  sliderLabel.innerText = "Nilai Korelasi";

}
if(method !== "corr"){

  alphaSelect.disabled = false;

  testType.disabled = false;

}

  let x = [];
  let y = [];

  for(let i = -4; i <= 4; i += 0.1){

    x.push(i);

    y.push(normalDistribution(i));

  }

  // ==================================================
  // MODE 2D
  // ==================================================

  if(currentView === "2d"){

    let curve = {

      x: x,

      y: y,

      type: 'scatter',

      mode: 'lines',

      name:'Kurva Normal',

      line: {
        color: '#38bdf8',
        width: 5
      }

    };
let pointColor = "#22c55e";

let distance = Math.abs(zCritical - Math.abs(z));

if(distance <= 0.3){

  pointColor = "#facc15";

}

if(Math.abs(z) >= zCritical){

  pointColor = "#ef4444";

}
    let point = {

      x: [z],

      y: [normalDistribution(z)],

      mode: 'markers+text',

      type: 'scatter',
      name:'Nilai Hitung',

      text:[
`${method === "f" ? "F" : "Z"} = ${z.toFixed(2)}`
],
      

      textposition: 'top center',

      marker:{

  color:pointColor,

  size:22,

  opacity:1,

  line:{
    color:"white",
    width:3
  }

}

    };
    let guideLine = {

  x:[z,z],

  y:[0, normalDistribution(z)],

  mode:'lines',

  type:'scatter',

  showlegend:false,

  line:{
    color:'yellow',
    width:2,
    dash:'dash'
  }

};
let criticalLine = {

  x:[zCritical,zCritical],

  y:[0, normalDistribution(zCritical)],

  mode:'lines',

  type:'scatter',

  name: method === "f"
? 'F Tabel'
: 'Z Tabel',

  line:{

    color:'#ef4444',

    width:3,

    dash:'dot'

  }

};

    let criticalAreas = [];
    let criticalLegend = {

  x:[null],

  y:[null],

  type:'scatter',

  mode:'lines',

  name:'Daerah Kritis',

  line:{
    color:'red',
    width:8
  }

};

    // =========================
    // UJI KANAN
    // =========================

    if(mode === "right"){

      let criticalX = [];
      let criticalY = [];

      for(let i = zCritical; i <= 4; i += 0.1){

        criticalX.push(i);

        criticalY.push(normalDistribution(i));

      }

      criticalAreas.push({
        name:'Daerah Kritis',

        x: criticalX,

        y: criticalY,

        fill: 'tozeroy',

        type: 'scatter',

        mode: 'lines',
        showlegend:false,

        fillcolor: 'rgba(239,68,68,0.4)',

        line: {
          color: 'rgba(0,0,0,0)'
        }

      });

    }

    // =========================
    // UJI KIRI
    // =========================

    if(mode === "left"){

      let criticalX = [];
      let criticalY = [];

      for(let i = -4; i <= -zCritical; i += 0.1){

        criticalX.push(i);

        criticalY.push(normalDistribution(i));

      }

      criticalAreas.push({
        name:'Daerah Kritis',

        x: criticalX,

        y: criticalY,

        fill: 'tozeroy',

        type: 'scatter',

        mode: 'lines',
        showlegend:false,

        fillcolor: 'rgba(239,68,68,0.4)',

        line: {
          color: 'rgba(0,0,0,0)'
        }

      });

    }

    // =========================
    // UJI DUA EKOR
    // =========================

    if(mode === "two"){

      // kiri
      let leftX = [];
      let leftY = [];

      for(let i = -4; i <= -zCritical; i += 0.1){

        leftX.push(i);

        leftY.push(normalDistribution(i));

      }

      criticalAreas.push({
        name:'Daerah Kritis',

        x: leftX,

        y: leftY,

        fill: 'tozeroy',

        type: 'scatter',

        mode: 'lines',
        showlegend:false,

        fillcolor: 'rgba(239,68,68,0.4)',

        line: {
          color: 'rgba(0,0,0,0)'
        }

      });

      // kanan
      let rightX = [];
      let rightY = [];

      for(let i = zCritical; i <= 4; i += 0.1){

        rightX.push(i);

        rightY.push(normalDistribution(i));

      }

      criticalAreas.push({
        name:'Daerah Kritis',

        x: rightX,

        y: rightY,

        fill: 'tozeroy',

        type: 'scatter',

        mode: 'lines',
        showlegend:false,

        fillcolor: 'rgba(239,68,68,0.4)',

        line: {
          color: 'rgba(0,0,0,0)'
        }

      });

    }

    Plotly.react(

      'chart',

      [
  curve,
  criticalLegend,
  ...criticalAreas,
  criticalLine,
  guideLine,
  point
],

      {

        title:'Visualisasi Interaktif Uji Hipotesis',

        paper_bgcolor:'rgba(0,0,0,0)',

        plot_bgcolor:'rgba(0,0,0,0)',

        font:{
          color:'white'
        },
        annotations:[

{

x:z,

y:0,

text:z.toFixed(2),

showarrow:false,

yshift:-35,

font:{
color:"#facc15",
size:18
}

},

{

x:zCritical,

y:0,

text:`
${method === "f" ? "F" : "Z"} Tabel
${zCritical}
`,

showarrow:false,

yshift:-35,

font:{
color:"#ef4444",
size:18
}

}

],

      },
      

      {
        responsive:true
      }

    );

  }

  // ==================================================
  // MODE 3D
  // ==================================================

  if(currentView === "3d"){

    let zAxis = [];

    for(let i = 0; i <= 1; i += 0.1){

      zAxis.push(i);

    }

    let surfaceZ = [];

    for(let i = 0; i < zAxis.length; i++){

      let row = [];

      for(let j = 0; j < x.length; j++){

        row.push(normalDistribution(x[j]));

      }

      surfaceZ.push(row);

    }

    // =========================
    // SURFACE 3D
    // =========================

    let surface = {

      z: surfaceZ,

      x: x,

      y: zAxis,

      type: 'surface',

      colorscale: 'Turbo',

      contours: {

        z: {

          show:true,

          usecolormap:true,

          highlightcolor:"#42f5ef",

          project:{z:true}

        }

      },

      lighting: {

        ambient:0.8,

        diffuse:1,

        roughness:0.4,

        specular:0.9

      },

      lightposition: {

        x:100,

        y:200,

        z:300

      }

    };

    // =========================
    // TITIK Z
    // =========================

    let point3D = {

      x:[z],

      y:[0.5],

      z:[normalDistribution(z)],

      mode:'markers+text',

      type:'scatter3d',

      text: [`${method.toUpperCase()} = ${z.toFixed(2)}`],

      textposition:'top center',

      marker:{
        color:'#ff0000',
        size:14,
        symbol:'diamond'
      }

    };

    Plotly.react(

      'chart',

      [surface, point3D],

      {

        title:'Visualisasi 3D Uji Hipotesis',

        paper_bgcolor:'rgba(0,0,0,0)',

        font:{
          color:'white'
        },

        scene:{

          aspectratio:{
  x:3,
  y:1.5,
  z:1.5
},

          camera:{

           eye:{
  x:2.8,
  y:2.5,
  z:1.8
}

          },

          xaxis:{

            
            title: method === "f"
? 'Nilai F'
: 'Nilai Z',

            backgroundcolor:'rgb(20,20,20)',

            gridcolor:'white',

            showbackground:true,

            zerolinecolor:'white',

            color:'white'

          },

          yaxis:{

            title:'Depth',

            backgroundcolor:'rgb(30,30,30)',

            gridcolor:'white',

            showbackground:true,

            zerolinecolor:'white',

            color:'white'

          },

          zaxis:{

            title:'Probabilitas',

            backgroundcolor:'rgb(40,40,40)',

            gridcolor:'white',

            showbackground:true,

            zerolinecolor:'white',

            color:'white'

          }

        }

      },

      {
        responsive:true
      }

    );

  }

  // ==================================================
  // LOGIKA H0
  // ==================================================

  let reject = false;

  if(mode === "right"){

    reject = z > zCritical;

  }

  if(mode === "left"){

    reject = z < -zCritical;

  }

  if(mode === "two"){

    reject = z > zCritical || z < -zCritical;

  }

  if(reject){

  decisionOutput.innerHTML =
'<span style="color:#ef4444;">H0 Ditolak</span>';

  result.innerHTML = `

    <span style="color:#ef4444;">
      H0 Ditolak
    </span>

    <br>

    <small>
      Nilai masuk daerah kritis
    </small>

  `;

}else{

  decisionOutput.innerHTML =
'<span style="color:#22c55e;">H0 Diterima</span>';

  result.innerHTML = `

    <span style="color:#22c55e;">
      H0 Diterima
    </span>

    <br>

    <small>
      Nilai tidak masuk daerah kritis
    </small>

  `;

}

}

// =========================
// EVENTS
// =========================

slider.addEventListener(
  "input",
  generateCurve
);

alphaSelect.addEventListener(
  "change",
  generateCurve
);

testType.addEventListener(
  "change",
  generateCurve
);

viewMode.addEventListener(
  "change",
  generateCurve
);
manualInput.addEventListener(
  "input",
  function(){

    slider.value = manualInput.value;

    generateCurve();

  }
);

methodType.addEventListener(
  "change",
  generateCurve
);

// =========================
// LOAD AWAL
// =========================

generateCurve();