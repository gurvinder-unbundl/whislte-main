require("dotenv").config();
const { SitemapStream, streamToPromise } = require("sitemap");
const { createWriteStream, existsSync, mkdirSync } = require("fs");
const { Readable } = require("stream");
const axios = require("axios");

async function fetchDynamicData(apiUrl, key) {
  try {
    const response = await axios.get(apiUrl);
    const data = response.data.data;
    return Array.isArray(data) ? data.map((item) => item[key]) : [];
  } catch (error) {
    console.error(`Error fetching dynamic data from ${apiUrl}:`, error);
    return [];
  }
}

async function fetchBlogs() {
  try {
    const [bracesResponse, alignersResponse] = await Promise.all([
      axios.get(`${process.env.REACT_APP_API_URL}BlogByCategory/braces`),
      axios.get(`${process.env.REACT_APP_API_URL}BlogByCategory/aligners`),
    ]);
    const bracesBlogs = bracesResponse.data.data || [];
    const alignersBlogs = alignersResponse.data.data || [];
    return bracesBlogs.concat(alignersBlogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
}

async function fetchDynamicExpertNames(dataKey) {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}doctors_data_for_sitemap`
    );
    const doctorData = response.data.data[dataKey] || [];
    return doctorData.map((doctor) => doctor.expert_name_slug);
  } catch (error) {
    console.error(
      `Error fetching dynamic expert names from ${dataKey}:`,
      error
    );
    return [];
  }
}

async function generateSitemap() {
  try {
    const [
      slugs,
      treatmentSlugs,
      locationSlugs,
      blogCategorySlugs,
      blogSlugs,
      locationDoctorSlugs,
      locationMduDoctorSlugs,
    ] = await Promise.all([
      fetchDynamicData(
        `${process.env.REACT_APP_API_URL}productCategory`,
        "slug"
      ),
      fetchDynamicData(
        `${process.env.REACT_APP_API_URL}treatments`,
        "treatment_slug"
      ),
      fetchDynamicData(
        `${process.env.REACT_APP_API_URL}clinic_data_for_sitemap`,
        "clinic_name_slug"
      ),
      fetchDynamicData(
        `${process.env.REACT_APP_API_URL}allBlogCategory`,
        "slug"
      ),
      fetchBlogs(),
      fetchDynamicExpertNames("clinic_doctor_data"),
      fetchDynamicExpertNames("MDU_doctor_data"),
    ]);

    const allExpertNames = [...locationDoctorSlugs, ...locationMduDoctorSlugs];

    const links = [
      { url: "/", changefreq: "daily", priority: 1.0 },
      { url: "/about-us", changefreq: "daily", priority: 0.9 },
      { url: "/privacy-policy", changefreq: "daily", priority: 0.9 },
      { url: "/refund-policy", changefreq: "daily", priority: 0.9 },
      { url: "/product-liability-terms", changefreq: "daily", priority: 0.9 },
      {
        url: "/product-terms-conditions",
        changefreq: "daily",
        priority: 0.9,
      },
      { url: "/location", changefreq: "daily", priority: 0.9 },
      { url: "/search", changefreq: "daily", priority: 0.7 },
      { url: "/media", changefreq: "daily", priority: 0.9 },
      { url: "/treatment", changefreq: "daily", priority: 0.9 },
      { url: "/careers", changefreq: "daily", priority: 0.9 },
      { url: "/blog", changefreq: "daily", priority: 0.9 },
      { url: "/faqs", changefreq: "daily", priority: 0.9 },
      { url: "/smile-test", changefreq: "daily", priority: 0.7 },
      { url: "/landing-page", changefreq: "daily", priority: 0.7 },
      { url: "/testimonials", changefreq: "daily", priority: 0.9 },
      { url: "/smile-assessment-new", changefreq: "daily", priority: 0.7 },
      { url: "/congratulation", changefreq: "daily", priority: 0.7 },
      { url: "/thank-you", changefreq: "daily", priority: 0.7 },
      { url: "/aligners-cost", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/ahmedabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/amritsar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/bengaluru", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/bhiwadi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/chandigarh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/chennai", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/derabassi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/faridabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/ghaziabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/greater-noida", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/gurgaon", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/hyderabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/jaipur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/jalandhar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/kakinada", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/ludhiana", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/mohali", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/navi-mumbai", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/new-delhi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/noida", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/panchkula", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/pune", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/vijayawada", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/vizag", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/zirakpur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/thane", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-cost/secunderabad", changefreq: "daily", priority: 0.9 },
      { url: "/teeth-braces-cost", changefreq: "daily", priority: 0.9 },
      { url: "/teeth-braces-cost/ahmedabad", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/amritsar", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/bengaluru", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/bhiwadi", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/chandigarh", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/chennai", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/derabassi", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/faridabad", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/ghaziabad", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/greater-noida", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/gurgaon", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/hyderabad", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/jaipur", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/jalandhar", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/kakinada", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/ludhiana", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/mohali", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/navi-mumbai", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/new-delhi", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/noida", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/panchkula", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/pune", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/vijayawada", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/vizag", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/zirakpur", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/thane", "changefreq": "daily", "priority": 0.9 },
      { url: "/teeth-braces-cost/secunderabad", "changefreq": "daily", "priority": 0.9 },
      { url: "/aligners-near-me", "changefreq": "daily", "priority": 0.9 },
      { url: "/aligners-near-me/ahmedabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/amritsar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/bengaluru", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/chandigarh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/chennai", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/faridabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/ghaziabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/greater-noida", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/gurgaon", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/hyderabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/jaipur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/jalandhar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/kakinada", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/ludhiana", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/mohali", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/navi-mumbai", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/noida", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/panchkula", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/pune", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/vijayawada", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/vizag", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/zirakpur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/thane", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/secunderabad", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/derabassi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/bhiwadi", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/vasant-kunj", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/noida-sec-143", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/palam", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/khanpur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/cr-park", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/trinagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/old-rajinder-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/vivek-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/pandav-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/vikas-puri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-11", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/keshavpuram", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/pitampura-pocket-kd", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rani-jhansi-road", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/shastri-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/shalimar-bagh-ab-block", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/shalimar-bagh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/janakpuri-jail-road", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/ashok-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/derawal-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-11", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/ashok-vihar-phase-2", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-7", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/east-patel-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rani-bagh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/pitampura", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-22", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/model-town", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-24", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/adarsh-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/pushpanjali-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/kalkaji", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/parmanand-colony", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/preet-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rajouri-garden-main-market", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rajapuri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-5", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-3", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-19", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/paschim-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/model-town-3", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-10", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/najafgarh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/karol-bagh-rohtak-road", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-mor", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-7", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/nawada-uttam-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mayur-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/inderpuri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/guru-harkishan-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/kirti-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/dwarka-sec-12", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-15", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/punjabi-bagh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/pankha-road", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/tagore-garden", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/shivalik", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/paschim-vihar-main-market", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/meenakshi-garden", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/karolbagh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/prashant-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/naraina", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/kamla-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/tilak-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/gk-1", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/saini-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/gk-2", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/vikaspuri-block-d", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/ramesh-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/janak-puri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/hari-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/lajpat-nagar-ii", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/shanti-niketan", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/patparganj", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/kailash-colony", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/hosp-red-cross-dilshad-garden", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/jungpura", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/amar-colony", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/chhattarpur", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/alaknanda", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rana-pratap-bagh", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/new-friends-colony", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/yv-bhajanpura", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/kishangarh-vasant-kunj", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/krishna-nagar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/geeta-colony", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/safdarjung-development-area", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/deer-park", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mahavir-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/saraswati-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/saket", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/sarita-vihar", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/block-c3-janakpuri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/munirka", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/vasundhara-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/neb-sarai", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/nizamuddin-west", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rk-puram", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mayur-vihar-phase-3", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/green-park", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/durgapuri", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/daryaganj", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mehrauli", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/south-ex-1", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sector-16", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mdu-134-del-saket", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/hudson-lane", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/safdarjung-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mdu-192-del-munirka", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/mdu-187-del-saini-enclave", changefreq: "daily", priority: 0.9 },
      { url: "/aligners-near-me/new-delhi/rohini-sec-6", changefreq: "daily", priority: 0.9 },




 {
        url: "/aligners-and-braces-new-otp",
        changefreq: "daily",
        priority: 0.7,
      },
      ...slugs.map((slug) => ({
        url: `/${slug}`,
        changefreq: "daily",
        priority: 0.9,
      })),
      ...treatmentSlugs.map((slug) => ({
        url: `/treatment/${slug}`,
        changefreq: "daily",
        priority: 0.8,
      })),
      ...locationSlugs.map((slug) => ({
        url: `/location/${slug}`,
        changefreq: "daily",
        priority: 0.8,
      })),
      ...blogCategorySlugs.map((slug) => ({
        url: `/blog/${slug}`,
        changefreq: "daily",
        priority: 0.8,
      })),
      ...blogSlugs.map((blog) => ({
        url: `/blog/${blog?.type_name.toLowerCase()}/${blog?.slug}`,
        changefreq: "daily",
        priority: 0.8,
      })),
      // ...locationDoctorSlugs.map((name) => ({
      //   url: `/location-profile/${name}`,
      //   changefreq: "daily",
      //   priority: 0.6,
      // })),
      // ...locationMduDoctorSlugs.map((name) => ({
      //   url: `/location-MDU-profile/${name}`,
      //   changefreq: "daily",
      //   priority: 0.6,
      // })),
      // ...allExpertNames.map((name) => ({
      //   url: `/doctor-profile/${name}`,
      //   changefreq: "daily",
      //   priority: 0.6,
      // })),
    ];

    const publicDir = "./public";
    if (!existsSync(publicDir)) {
      mkdirSync(publicDir);
    }

    const stream = new SitemapStream({
      hostname: `${process.env.REACT_APP_API_S3}`,
    });
    const data = await streamToPromise(Readable.from(links).pipe(stream));
    createWriteStream(`${publicDir}/sitemap.xml`).write(data.toString());

    console.log("Sitemap successfully generated and saved.");
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }
}

generateSitemap();
