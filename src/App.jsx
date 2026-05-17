import React, { useEffect, useState } from "react";
import "./App.css";
import {
  WiSunrise,
  WiSunset,
  WiHumidity,
  WiBarometer,
  WiStrongWind,
} from "react-icons/wi";
import { ToastContainer, toast } from "react-toastify";
import { translations } from "./data";
import { Icon } from "@iconify/react";

function App() {
  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      "01d": "meteocons:clear-day-fill",
      "01n": "meteocons:clear-night-fill",
      "02d": "meteocons:partly-cloudy-day-fill",
      "02n": "meteocons:partly-cloudy-night-fill",
      "03d": "meteocons:cloudy-fill",
      "03n": "meteocons:cloudy-fill",
      "04d": "meteocons:overcast-day-fill",
      "04n": "meteocons:overcast-night-fill",
      "09d": "meteocons:drizzle-fill",
      "09n": "meteocons:drizzle-fill",
      "10d": "meteocons:rain-fill",
      "10n": "meteocons:rain-fill",
      "11d": "meteocons:thunderstorms-day-fill",
      "11n": "meteocons:thunderstorms-night-fill",
      "13d": "meteocons:snow-fill",
      "13n": "meteocons:snow-fill",
      "50d": "meteocons:mist-fill",
      "50n": "meteocons:mist-fill",
    };
    return iconMap[iconCode] || "meteocons:clear-day-fill";
  };
  const API_KEY = import.meta.env.VITE_API_KEY;

  const [InputData, setInputData] = useState("");
  const [nowLang, setNowLang] = useState("ar");
  const [weatherOfTheCity, setWeatherOfTheCity] = useState({
    temp: 0,
    temp_max: 0,
    lon: 32.5349123,
    lat: 15.5635972,
  });
  const [loading, setLoading] = useState(true);

  // ✅ className مشترك لكل البطاقات
  const cardClass =
    "text-shadow-lg py-2 flex flex-col justify-around items-center h-full w-full rounded-md backdrop-filter backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/25 hover:scale-105 transition-all duration-300 cursor-default";

  const t = nowLang === "ar" ? translations.ar : translations.en;

  const changeLang = () => {
    setNowLang(nowLang === "ar" ? "en" : "ar");
  };

  const fetchDataType = async (InputsData) => {
    if (!InputData) return;
    const urlCity = `http://api.openweathermap.org/geo/1.0/direct?q=${InputsData || "Khartoum"}&limit=1&lang=${nowLang === "ar" ? "ar" : "en"}&appid=${API_KEY}`;
    try {
      setLoading(true);
      const response = await fetch(urlCity);
      const result = await response.json();
      if (!result.length) {
        toast(t.error);
        setLoading(false);
        return;
      }
      const { lat, lon } = result[0];
      setWeatherOfTheCity((pre) => ({ ...pre, lon, lat }));
      setLoading(false);
    } catch (error) {
      setLoading(false);
      toast(t.error);
      throw new Error(error);
    }
  };

  function handleChange(e) {
    setInputData(e.target.value);
  }

  function handlerEnter() {
    fetchDataType(InputData);
  }

  useEffect(() => {
    let time = setTimeout(() => {
      if (InputData) fetchDataType(InputData);
    }, 800);
    return () => clearTimeout(time);
  }, [InputData]);

  useEffect(() => {
    const urlCityWeather = `https://api.openweathermap.org/data/2.5/weather?lat=${weatherOfTheCity?.lat}&lon=${weatherOfTheCity?.lon}&appid=${API_KEY}&lang=${nowLang === "ar" ? "ar" : "en"}`;
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(urlCityWeather);
        const result = await response.json();
        if (result.cod != 200) {
          setLoading(false);
          toast.error(t.error, { icon: "⛈️" });
          return;
        }
        setWeatherOfTheCity({
          ...result,
          lon: result.coord.lon,
          lat: result.coord.lat,
        });
        setLoading(false);
      } catch (error) {
        setLoading(false);
        throw new Error(error);
      }
    };
    fetchData();
  }, [nowLang, weatherOfTheCity.lat, weatherOfTheCity.lon]);

  return (
    <div
      dir={nowLang === "ar" ? "rtl" : "ltr"}
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1920&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="h-screen w-full"
    >
      {loading ? (
        <div
          className="flex justify-center items-center h-screen"
          role="status"
        >
          <svg
            aria-hidden="true"
            className="w-16 h-16 text-white animate-spin"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>
      ) : (
        <div className="container flex flex-col justify-center items-center mx-auto h-dvh text-white">
          {/* Header */}
          <header className="flex justify-between items-center w-full px-3 my-2 md:w-3/4 md:mx-auto">
            <div className="flex w-full gap-1 md:gap-2">
              <input
                value={InputData}
                type="text"
                placeholder={t.placeholder}
                className="border p-2 md:p-3 w-full border-white/30 rounded-md backdrop-blur-md bg-white/10 placeholder:text-white/70 text-white outline-none focus:border-white/60 transition-all text-sm md:text-base"
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handlerEnter();
                }}
              />
              <button
                onClick={handlerEnter}
                className="border px-3 md:px-6 py-2 md:py-3 border-white/30 text-white rounded-md backdrop-blur-md bg-white/10 hover:bg-white/25 transition-all duration-300 cursor-pointer whitespace-nowrap text-sm md:text-base"
              >
                {t.search}
              </button>
              <button
                onClick={changeLang}
                className="border px-3 md:px-4 py-2 md:py-3 border-white/30 text-white rounded-md backdrop-blur-md bg-white/10 hover:bg-white/25 transition-all duration-300 cursor-pointer text-sm md:text-base"
              >
                {nowLang === "ar" ? "EN" : "AR"}
              </button>
            </div>
          </header>

          {/* Main */}
          <main className="flex flex-row justify-center w-full px-3 md:w-3/4 md:mx-auto gap-2 md:gap-4">
            {/* البطاقات اليسار */}
            <div className="flex flex-col justify-center w-1/2">
              <ul className="grid grid-cols-2 gap-1 md:gap-3 h-full">
                <li className={cardClass}>
                  <span className="text-xs md:text-sm opacity-80">
                    {t.sunrise}
                  </span>
                  <WiSunrise className="text-4xl md:text-8xl" />
                  <div className="text-center text-xs md:text-3xl">
                    {new Date(
                      weatherOfTheCity?.sys?.sunrise * 1000,
                    ).toLocaleTimeString(nowLang === "ar" ? "ar-EG" : "en-US")}
                  </div>
                </li>

                <li className={cardClass}>
                  <span className="text-xs md:text-sm opacity-80">
                    {t.sunset}
                  </span>
                  <WiSunset className="text-4xl md:text-8xl" />
                  <div className="text-center text-xs md:text-3xl">
                    {new Date(
                      weatherOfTheCity?.sys?.sunset * 1000,
                    ).toLocaleTimeString(nowLang === "ar" ? "ar-EG" : "en-US")}
                  </div>
                </li>

                <li className={cardClass}>
                  <span className="text-xs md:text-sm opacity-80">
                    {t.humidity}
                  </span>
                  <WiHumidity className="text-4xl md:text-8xl" />
                  <span className="text-center text-xs md:text-3xl">
                    {weatherOfTheCity?.main?.humidity}%
                  </span>
                </li>

                <li className={cardClass}>
                  <span className="text-xs md:text-sm opacity-80">
                    {t.pressure}
                  </span>
                  <WiBarometer className="text-4xl md:text-8xl" />
                  <span className="text-center text-xs md:text-3xl">
                    {weatherOfTheCity?.main?.pressure}{" "}
                    <span className="text-xs">
                      {nowLang === "en" ? "hPa" : "هكتوباسكال"}
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            {/* البطاقات اليمين */}
            <div className="flex flex-col justify-between items-center w-1/2 gap-1 md:gap-3">
              <div className={`${cardClass} py-2 md:py-5`}>
                <h1 className="text-sm md:text-4xl font-semibold">
                  {weatherOfTheCity?.name}
                </h1>
                {weatherOfTheCity?.weather?.map((e, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <h2 className="hidden sm:block text-xl md:text-2xl text-center">
                      {e.main}
                    </h2>
                    <Icon
                      icon={getWeatherIcon(e.icon)}
                      width={window.innerWidth < 768 ? "70" : "120"}
                      height={window.innerWidth < 768 ? "70" : "120"}
                    />
                    <span className="text-sm md:text-3xl text-center my-1">
                      {weatherOfTheCity?.main?.temp
                        ? (weatherOfTheCity.main.temp - 273.15).toFixed()
                        : 0}
                      °C
                    </span>
                    <p className="text-xs md:text-lg text-center opacity-90">
                      {e.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className={`${cardClass} py-2 md:py-5`}>
                <span className="text-xs md:text-sm opacity-80">{t.wind}</span>
                <WiStrongWind className="text-4xl md:text-8xl" />
                <span className="text-center text-xs md:text-3xl">
                  {weatherOfTheCity?.wind?.speed}{" "}
                  {nowLang === "en" ? "m/s" : "م/ث"}
                </span>
              </div>

              {/* Footer */}
              <div
                dir="ltr"
                className="w-full rounded-md backdrop-blur-md bg-white/10 border border-white/20 p-2 md:p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 md:gap-2">
                    <span className="text-sm md:text-xl">🎨</span>
                    <div>
                      <p className="text-xs opacity-60 uppercase tracking-widest hidden md:block">
                        Designed by
                      </p>
                      <p className="font-bold text-xs md:text-sm">
                        AYMAN KAMAL
                      </p>
                    </div>
                  </div>
                  <div className="w-px h-6 bg-white/20" />
                  <div className="hidden sm:flex  items-center gap-1 md:gap-2">
                    <span className="text-sm md:text-xl">⛅</span>
                    <div>
                      <p className="text-xs opacity-60 uppercase tracking-widest hidden md:block">
                        Powered by
                      </p>
                      <p className=" font-bold text-xs md:text-sm">
                        WeatherApi
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      )}
      <ToastContainer
        position="top-center"
        autoClose={1000}
        toastStyle={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          color: "gary",
          borderRadius: "12px",
          textAlign: "center",
        }}
      />
    </div>
  );
}

export default App;
