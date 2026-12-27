// Fonction auxiliaire pour récupérer la valeur de l'option cochée (Chapitre 4)
function getRadioValue(group) {
    if (!group) return "";
    if (group.length) {
        for (var i = 0; i < group.length; i++) {
            if (group[i].checked) {
                return group[i].value;
            }
        }
    } else if (group.checked) {
        return group.value;
    }
    return "";
}

function calculerNote(form) {
    // 1. Vérification obligatoire de la présence d'une réponse pour chaque question
    for (var i = 1; i <= 10; i++) {
        var group = form["q" + i];
        var val = getRadioValue(group);
        if (val === "") {
            alert("Attention : Veuillez répondre à la Question " + i + " avant de valider le quizz !");
            return;
        }
    }

    // 2. Calcul du score selon les valeurs sélectionnées (Chapitre 4)
    var score = 0;
    var total = 10;
    var reponsesCorrectes = "";

    // Q1 : Flutter
    if (getRadioValue(form.q1) === "Flutter") { score++; }
    reponsesCorrectes += "<p><strong>Q1 (Mobile) :</strong> Flutter (Framework multiplateforme développé par Google)</p>";

    // Q2 : FastAPI
    if (getRadioValue(form.q2) === "FastAPI") { score++; }
    reponsesCorrectes += "<p><strong>Q2 (Backend Python) :</strong> FastAPI (Framework moderne et rapide pour APIs REST)</p>";

    // Q3 : JWT
    if (getRadioValue(form.q3) === "JWT") { score++; }
    reponsesCorrectes += "<p><strong>Q3 (Sécurité API) :</strong> JWT (JSON Web Token pour l'authentification sécurisée)</p>";

    // Q4 : MVC
    if (getRadioValue(form.q4) === "MVC") { score++; }
    reponsesCorrectes += "<p><strong>Q4 (Architecture) :</strong> Architecture MVC (Modèle - Vue - Contrôleur)</p>";

    // Q5 : VLAN
    if (getRadioValue(form.q5) === "VLAN") { score++; }
    reponsesCorrectes += "<p><strong>Q5 (Commutation Réseau) :</strong> VLAN (Segmentation logique du réseau local)</p>";

    // Q6 : TCP
    if (getRadioValue(form.q6) === "TCP") { score++; }
    reponsesCorrectes += "<p><strong>Q6 (Protocole Transport) :</strong> TCP (Protocole garantissant la livraison fiable)</p>";

    // Q7 : QoS_Service
    if (getRadioValue(form.q7) === "QoS_Service") { score++; }
    reponsesCorrectes += "<p><strong>Q7 (Télécoms) :</strong> Qualité de Service (Quality of Service)</p>";

    // Q8 : WPA2
    if (getRadioValue(form.q8) === "WPA2") { score++; }
    reponsesCorrectes += "<p><strong>Q8 (Sécurité Wi-Fi) :</strong> WPA2 (Norme de chiffrement sécurisée sans fil)</p>";

    // Q9 : Regression
    if (getRadioValue(form.q9) === "Regression") { score++; }
    reponsesCorrectes += "<p><strong>Q9 (Machine Learning) :</strong> Algorithme de Régression (Prédiction de valeurs continues)</p>";

    // Q10 : PostgreSQL
    if (getRadioValue(form.q10) === "PostgreSQL") { score++; }
    reponsesCorrectes += "<p><strong>Q10 (Base de Données) :</strong> PostgreSQL (SGBD relationnel robuste et open-source)</p>";

    // 3. Choix du message d'appréciation
    var appreciation = "";
    if (score >= 8) {
        appreciation = "<span style='color: green; font-weight: bold;'>Excellent ! Vos exigences techniques correspondent parfaitement au profil de Mohamed Frikha.</span>";
    } else if (score >= 5) {
        appreciation = "<span style='color: orange; font-weight: bold;'>Bon niveau ! Vous partagez plusieurs socles techniques communs.</span>";
    } else {
        appreciation = "<span style='color: red; font-weight: bold;'>Des écarts identifiés. Découvrez les détails de ses projets sur le site.</span>";
    }

    // 4. Affichage dynamique du résultat dans le DOM (document.getElementById)
    var zoneResultat = document.getElementById("zone-resultat");
    if (zoneResultat) {
        zoneResultat.innerHTML = "<div style='background-color: #eef5fc; padding: 15px; border-radius: 6px; border: 2px solid #0055a5; margin-top: 20px;'>" +
            "<h3 style='color: #003366; margin-top:0;'>Résultat du Quizz : " + score + " / " + total + "</h3>" +
            "<p>" + appreciation + "</p>" +
            "<hr />" +
            "<h4 style='color: #0055a5;'>Liste des réponses correctes :</h4>" +
            reponsesCorrectes +
            "</div>";
    }
}