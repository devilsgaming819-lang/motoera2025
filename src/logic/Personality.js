export function calculatePersonality(data) {
  const km = Number(data.km || 0);
  const trips = Number(data.trips || 0);
  const speed = Number(data.speed || 0);
  const accidents = Number(data.accidents || 0);

  // 🔥 Throttle Addict
  if (km > 8000 && speed > 140) {
    return {
      title: "THROTTLE ADDICT",
      caption: "Lives for open throttle and empty roads",
    };
  }

  // 🐺 Night Rider
  if (speed > 130 && trips < 15) {
    return {
      title: "NIGHT RIDER",
      caption: "Fast, focused, disappears after sunset",
    };
  }

  // 😈 Weekend Menace
  if (trips >= 20 && km < 4000) {
    return {
      title: "WEEKEND MENACE",
      caption: "Office on weekdays, chaos on weekends",
    };
  }

  // 🌄 Highway Nomad
  if (km > 6000 && trips >= 25) {
    return {
      title: "HIGHWAY NOMAD",
      caption: "Home is wherever the road ends",
    };
  }

  // 🧘 Calm Cruiser
  if (speed < 120 && accidents === 0) {
    return {
      title: "CALM CRUISER",
      caption: "Smooth rides. Zero drama.",
    };
  }

  // 🌿 Peaceful Explorer (default)
  return {
    title: "PEACEFUL EXPLORER",
    caption: "Rides for the views, not the rush",
  };
}
