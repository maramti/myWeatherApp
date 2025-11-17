# Weather Forecast App

A simple React application that shows current weather and 5-day forecast for any city using the OpenWeatherMap API.

## Features

- Search for any city and get its current weather:
  - Temperature
  - Weather condition (sunny, cloudy, etc.)
  - Humidity
  - Wind speed
- 5-day weather forecast, updated every 3 hours
- Error handling for invalid city names or server issues
- Loading indicator while fetching data

## Technologies Used

- React (with Hooks: `useState`, `useEffect`)
- CSS for styling and responsive design
- OpenWeatherMap API for weather data
- Fetch API for HTTP requests

# Usage:
Enter a city name in the search input.

Click Search.

View the current weather and 5-day forecast for the city.

# Notes :

Forecast data is sampled every 8 intervals to give a single reading per day (the API returns data every 3 hours).

Error messages are shown if the city is invalid or if there is a network/server issue.
