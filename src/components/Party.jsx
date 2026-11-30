function Party ({Sundown}) {
  return (
    <div>
        <h2>Party Lined up for this week ... !</h2>

        <p># {Sundown.Partyid}</p>
        <h3>Party Name: {Sundown.PartyName}</h3>
        <h4>Party Venue: {Sundown.PartyVenue}</h4>
        <p>Party Time: {Sundown.PartyTime} </p>
        <p>Party Organizer: {Sundown.PartyGuest} </p>


    </div>
  )
}

export default Party;
