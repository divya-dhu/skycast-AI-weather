
export interface WeatherData {
  location: string;
  current: {
    temp: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    feelsLike: number;
    uvIndex: number;
    visibility: string;
    pressure: string;
  };
  forecast: Array<{
    day: string;
    temp: number;
    condition: string;
  }>;
  history: Array<{
    date: string;
    avgTemp: number;
    maxTemp: number;
    minTemp: number;
  }>;
  aiInsights: string;
  sources: Array<{ title: string; uri: string }>;
}

export interface SearchState {
  loading: boolean;
  error: string | null;
  data: WeatherData | null;
}
