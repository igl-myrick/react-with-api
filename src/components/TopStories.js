import React, { useEffect, useState } from "react";

function TopStories() {
  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [TopStories, setTopStories] = useState([]);

  useEffect(() => {
    fetch(`https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${process.env.REACT_APP_API_KEY}`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        } else {
          return response.json();
        }
      })
    .then((jsonifiedResponse) => {
      setTopStories(jsonifiedResponse.results);
      setIsLoaded(true);
    })
    .catch((error) => {
      setError(error.message);
      setIsLoaded(true);
    });
  }, []);
}

export default TopStories;