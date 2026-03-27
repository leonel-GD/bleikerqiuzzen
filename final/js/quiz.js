// ============================================================
// QUIZ - BleikerQuizzen
// ============================================================
// Vil du endre et spørsmål?
//   - Endre teksten i "sporsmal"
//   - Endre svarene i "svar" (alltid 4 stykk)
//   - Endre "riktig" til nummeret på riktig svar (0=A, 1=B, 2=C, 3=D)
// ============================================================

var sporsmal = [
    {
        avdeling: "Elektro og datateknologi",
        sporsmal: "Hva måles i Ohm (Ω)?",
        svar: ["Strøm", "Motstand", "Spenning", "Effekt"],
        riktig: 1
    },
    {
        avdeling: "Helse og oppvekst",
        erVideo: true,
        sporsmal: "Se videoen – hvilket scenario viser riktig fremgangsmåte?",
        svar: ["Scenario A", "Scenario B", "Scenario C", "Ingen av dem"],
        riktig: 1
    },
    {
        avdeling: "Idrettsfag",
        sporsmal: "Hva er restitusjon?",
        svar: ["Oppvarming", "Nedtrapping etter trening", "Kroppens gjenoppbygging etter belastning", "Maksimal trening"],
        riktig: 2
    },
    {
        avdeling: "Medier og kommunikasjon",
        sporsmal: "Hva betyr komposisjon i foto?",
        svar: ["Lysstyrke", "Hvordan elementer er plassert i bildet", "Kameraets størrelse", "Filformat"],
        riktig: 1
    },
    {
        avdeling: "Påbygging",
        sporsmal: "Hva betyr kildekritikk?",
        svar: ["Å bruke mange kilder", "Å vurdere om informasjon er troverdig", "Å skrive lange tekster", "Å kopiere kilder"],
        riktig: 1
    },
    {
        avdeling: "Salg, service og reiseliv",
        sporsmal: "Hva betyr bærekraftig turisme?",
        svar: ["Billige turer", "Turisme som tar hensyn til miljø og lokalsamfunn", "Kortere turer", "Bare flyreiser"],
        riktig: 1
    },
    {
        avdeling: "Teknologi- og industrifag",
        sporsmal: "Hva er HMS?",
        svar: ["Helse, miljø og sikkerhet", "Høy maskin standard", "Hoved maskin system", "Industriell standard"],
        riktig: 0
    },
    {
        avdeling: "IT og medieproduksjon",
        sporsmal: "Hva er versjonskontroll (Git)?",
        svar: ["Backup av PC", "System for å spore endringer i kode", "Antivirus", "Database"],
        riktig: 1
    },
    {
        avdeling: "Kombinasjonsklasse",
        sporsmal: "Hva betyr begrepet 'dugnad' i norsk kultur?",
        svar: ["Frivillig arbeid for fellesskapet", "En type mat", "En skoleeksamen", "En sport"],
        riktig: 0
    },
    {
        avdeling: "Demokrati og medborgerskap",
        sporsmal: "Hva bør du gjøre hvis du ser noen bli mobbet?",
        svar: ["Ignorere det", "Filme det", "Si ifra til en voksen eller hjelpe personen", "Le sammen med andre"],
        riktig: 2
    }
];

// ============================================================
// TRENGER DU IKKE ENDRE NOE UNDER HER
// ============================================================

var poeng = 0;
var gjeldende = 0;
var navn = "";

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("start-knapp").addEventListener("click", startQuiz);
    document.getElementById("navn-felt").addEventListener("keydown", function(e) {
        if (e.key === "Enter") startQuiz();
    });
    document.getElementById("prøv-igjen").addEventListener("click", resetQuiz);
    visHighscore("highscore-forhand");
});

function startQuiz() {
    navn = document.getElementById("navn-felt").value.trim();
    if (!navn) {
        document.getElementById("navn-felt").style.borderColor = "red";
        document.getElementById("navn-felt").placeholder = "Du må skrive navnet ditt!";
        return;
    }
    poeng = 0;
    gjeldende = 0;
    vis("quiz-skjerm");
    visSporsmal();
}

function visSporsmal() {
    var q = sporsmal[gjeldende];
    var total = sporsmal.length;

    // Fremdriftslinje
    var prosent = (gjeldende / total) * 100;
    document.getElementById("fremdrift").style.width = prosent + "%";
    document.getElementById("fremdrift-tekst").textContent = (gjeldende + 1) + " / " + total;

    // Avdeling og spørsmål
    document.getElementById("avdeling").textContent = q.avdeling;
    document.getElementById("sporsmal-tekst").textContent = q.sporsmal;

    // Video
    var videoOmrade = document.getElementById("video-omrade");
    if (q.erVideo) {
        videoOmrade.style.display = "block";
        videoOmrade.innerHTML = `
            <p style="font-weight:600; margin-bottom:10px;">Se videoen og svar:</p>
            <div class="video-ramme">
                <!-- LEGG INN DIN VIDEO HER -->
                <!-- YouTube: <iframe src="https://www.youtube.com/embed/VIDEO_ID" width="100%" height="100%" allowfullscreen style="border:none;"></iframe> -->
                <!-- Lokal fil: <video controls style="width:100%;"><source src="../videos/video.mp4" type="video/mp4"></video> -->
                <p style="color:rgba(255,255,255,0.5); text-align:center; padding:40px;">Legg inn video her</p>
            </div>
        `;
    } else {
        videoOmrade.style.display = "none";
        videoOmrade.innerHTML = "";
    }

    // Svaralternativer
    var liste = document.getElementById("svar-liste");
    liste.innerHTML = "";
    q.svar.forEach(function(svar, i) {
        var knapp = document.createElement("button");
        knapp.className = "svar-knapp";
        knapp.innerHTML = "<span class='bokstav'>" + ["A","B","C","D"][i] + "</span>" + svar;
        knapp.addEventListener("click", function() { svarPa(i); });
        liste.appendChild(knapp);
    });

    document.getElementById("tilbakemelding").style.display = "none";
    document.getElementById("neste-knapp").style.display = "none";
}

function svarPa(valgt) {
    var q = sporsmal[gjeldende];
    var riktig = q.riktig;

    if (valgt === riktig) poeng++;

    document.querySelectorAll(".svar-knapp").forEach(function(knapp, i) {
        knapp.disabled = true;
        if (i === riktig) knapp.classList.add("riktig");
        else if (i === valgt) knapp.classList.add("feil");
    });

    var tb = document.getElementById("tilbakemelding");
    tb.style.display = "block";
    if (valgt === riktig) {
        tb.className = "tilbakemelding riktig-melding";
        tb.textContent = "Riktig!";
    } else {
        tb.className = "tilbakemelding feil-melding";
        tb.textContent = "Feil. Riktig svar: " + ["A","B","C","D"][riktig] + " – " + q.svar[riktig];
    }

    var nesteKnapp = document.getElementById("neste-knapp");
    nesteKnapp.style.display = "block";
    nesteKnapp.textContent = gjeldende + 1 < sporsmal.length ? "Neste spørsmål →" : "Se resultatet 🏆";
    nesteKnapp.onclick = function() {
        gjeldende++;
        if (gjeldende < sporsmal.length) {
            visSporsmal();
        } else {
            visResultat();
        }
    };
}

function visResultat() {
    vis("resultat-skjerm");
    document.getElementById("poeng-tall").textContent = poeng;
    document.getElementById("total-tall").textContent = sporsmal.length;

    var prosent = poeng / sporsmal.length;
    var melding =
        prosent === 1   ? "sPerfekt! Du kan alt om Bleiker!" :
        prosent >= 0.7  ? "Veldig bra jobbet!" :
        prosent >= 0.4  ? "Ikke verst — prøv igjen!" :
                          "Les litt mer og prøv igjen!";
    document.getElementById("resultat-melding").textContent = melding;

    lagrePoeng(navn, poeng, sporsmal.length);
    visHighscore("highscore-resultat");
}

function resetQuiz() {
    vis("start-skjerm");
    document.getElementById("navn-felt").value = "";
    visHighscore("highscore-forhand");
}

function vis(id) {
    ["start-skjerm", "quiz-skjerm", "resultat-skjerm"].forEach(function(s) {
        document.getElementById(s).style.display = s === id ? "block" : "none";
    });
}

// --- HIGHSCORE ---
function lagrePoeng(n, p, tot) {
    var liste = hentPoeng();
    liste.push({ navn: n, poeng: p, total: tot, dato: new Date().toLocaleDateString("no-NO") });
    liste.sort(function(a, b) { return b.poeng - a.poeng; });
    localStorage.setItem("bleiker_quiz", JSON.stringify(liste.slice(0, 5)));
}

function hentPoeng() {
    try { return JSON.parse(localStorage.getItem("bleiker_quiz")) || []; }
    catch(e) { return []; }
}

function visHighscore(elId) {
    var el = document.getElementById(elId);
    if (!el) return;
    var liste = hentPoeng();
    if (liste.length === 0) {
        el.innerHTML = "<p style='color:#888;font-size:14px;'>Ingen resultater ennå!</p>";
        return;
    }
    var medaljer = ["🥇","🥈","🥉","4","5"];
    el.innerHTML = liste.map(function(e, i) {
        var erMeg = e.navn === navn ? "background-color:#f0f4f8;" : "";
        return `<div class="hs-rad" style="${erMeg}">
            <span>${medaljer[i]}</span>
            <span style="flex:1;font-weight:600;">${e.navn}</span>
            <span style="font-weight:700;color:#8c9ab1;">${e.poeng}/${e.total}</span>
        </div>`;
    }).join("");
}
