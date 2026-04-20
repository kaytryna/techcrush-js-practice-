function formatName (firstName, lastName){ 
    fullname = `${lastName.toUpperCase()} ${firstName.charAt(0).toUpperCase() + firstName.slice(1) }`;
    return fullname;
}
console.log (formatName("katherine", "Babalola"));