// JSON object containing information about four of my favorite singers
const singerData = {
    "singers": [
        {
            "name": "Beyoncé",
            "dateOfBirth": "September 4, 1981",
            "popularSongs": "Halo, Crazy in Love, Single Ladies",
            "hometown": "Houston, Texas"
        },
        {
            "name": "Taylor Swift",
            "dateOfBirth": "December 13, 1989",
            "popularSongs": "Love Story, Shake It Off, Anti-Hero",
            "hometown": "West Reading, Pennsylvania"
        },
        {
            "name": "Bruno Mars",
            "dateOfBirth": "October 8, 1985",
            "popularSongs": "Just the Way You Are, Grenade, Uptown Funk",
            "hometown": "Honolulu, Hawaii"
        },
        {
            "name": "The Weeknd",
            "dateOfBirth": "February 16, 1990",
            "popularSongs": "Blinding Lights, Save Your Tears, The Hills",
            "hometown": "Toronto, Ontario"
        }
    ]
};

// Find the table body by its ID
const singerTableBody = document.getElementById("singerTableBody");

// Loop through each singer in the JSON object
singerData.singers.forEach(function (singer) {

    // Create a new table row
    const tableRow = document.createElement("tr");

    // Add the singer's information to the row
    tableRow.innerHTML = `
        <td>${singer.name}</td>
        <td>${singer.dateOfBirth}</td>
        <td>${singer.popularSongs}</td>
        <td>${singer.hometown}</td>
    `;

    // Add the completed row to the table
    singerTableBody.appendChild(tableRow);
});