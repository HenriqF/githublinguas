
const token = '';

const btn = document.getElementById("get");
const txt = document.getElementById("txt");
const l = document.getElementById("l");

async function get(url) {
    const res = await fetch(url, {
        headers:{
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json"
        }
    });
    if (!res.ok){
        return {"sigmadabahia":1};
    }
    return await res.json();
}

async function show(user){
    var publicProjects = (await get(`https://api.github.com/users/${user}`))["public_repos"];
    var projectNames = [];
    for(var i =0; i < Math.ceil(publicProjects/100); i++){
        let projectData = await get(`https://api.github.com/users/${user}/repos?per_page=100&page=1`);

        for(var j = 0; j<projectData.length; j++){
            projectNames.push(projectData[j]["name"]);
        }
    }

    var languages = {};
    var totalCount = 0;

    var dominant = {};

    for(var i = 0; i < projectNames.length; i++){
        let projectLang = await get(`https://api.github.com/repos/${user}/${projectNames[i]}/languages`);
        
        let mx = 0;
        let maxLang = '';
        if ("sigmadabahia" in projectLang){
            continue;
        }
        for (const key in projectLang){
            if (!(key in languages)){
                languages[key] = 0;
            }
            addText(`${key}`);
            let s = parseInt(projectLang[key]);

            if (s > mx){
                mx = s;
                maxLang = key;
            }
            languages[key] += s;
            totalCount += s;
        }
        if (!(maxLang in dominant)){
            dominant[maxLang] = 0;
        }
        dominant[maxLang]++;
    }
    clear();

    var tosort = [];
    tosort = Object.entries(languages).map(([k, v]) => [k, ((v / totalCount) * 100).toFixed(2)]).sort((x, y) => y[1]-x[1]);

    for (var i = 0; i < tosort.length; i++ ){
        addText(`${tosort[i][0]} - ${tosort[i][1]}%`);
    }
    addText("=================");
    tosort = []
    tosort = Object.entries(dominant).map(([k, v]) => [k, v]).sort((x, y) => y[1]-x[1]);

    for (var i = 0; i < tosort.length; i++ ){
        addText(`${tosort[i][0]} - ${tosort[i][1]} rep`);
    }

    btn.style = 'display: ';
}

function addText(text){
    const p = document.createElement('p');
    p.textContent = text;
    l.appendChild(p);
}
function clear(){
    l.innerHTML = '';
}


btn.addEventListener('click', () =>{
    btn.style = 'display: none';
    clear();
    if (txt.value == ""){
        btn.style = 'display: ';
        return;
    }
    show(txt.value);
});


//console.log(projectNames, projectNames.length);


