//objects
let myProfile = {
    name : "Katherine",
    age : 20, 
    country : "Nigeria",
    hobby: "Listening to intelligent speakers"
};

displayProfile = (person) => {
    console.log(`Name: ${person.name}`);
    console.log(`Age: ${person.age}`);
    console.log(`Country: ${person.country}`);
    console.log(`Hobby: ${person.hobby}`);
};

displayProfile(myProfile);