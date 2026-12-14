let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function() {
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name:" + profile.name);
    console.log("Grade:" + profile.grade);
    console.log("Senior:" + profile.isSenior);
    console.log("favortieFoods:" + profile.favoriteFoods[1]);
    console.log(profile.favoriteFoods.length);
};
profileRequest.send();