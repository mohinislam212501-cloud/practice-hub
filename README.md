# হাইব্রিড স্টাডি হাব (সেন্ট্রাল ম্যাপ আর্কিটেকচার v4)

## ফোল্ডার কাঠামো
- `index.html` : মূল প্রফেশনাল ড্যাশবোর্ড (`Hind Siliguri` ফন্টসহ)
- `manifest.json` : সব ক্যাটাগরি ও ফাইলের সূচিপত্র
- `maps/` : **সেন্ট্রাল ম্যাপের আলাদা ফোল্ডার**
  - `INTL_WORLD_BASE_MAP_V1_data.json` : মূল বিশ্ব মানচিত্রের ডেটা ও ইঞ্জিন
  - `central-map.html` : সরাসরি দেখার সেন্ট্রাল ম্যাপ ভিউয়ার
  - `map_loader.js` : যেকোনো HTML ফাইল থেকে সেন্ট্রাল ম্যাপ লোড করার ইউনিভার্সাল লোডার
  - `map-registry.json` : ভবিষ্যতে নতুন ম্যাপ/JSON লেয়ার যুক্ত করার সূচিপত্র
- `international/` : **আন্তর্জাতিক বিষয়াবলি**
  - `civilization.html` : আপনার `CivilizationApp_Final (6).html` — যা এখন সরাসরি `../maps/INTL_WORLD_BASE_MAP_V1_data.json` থেকে ম্যাপ লোড করে।
- `bangla/`, `english/`, `gk/`, `geojson/` : অন্যান্য বিষয়ের ফোল্ডারসমূহ

## ভবিষ্যতে ম্যাপ আপডেট করার নিয়ম
ভবিষ্যতে ম্যাপ আপডেট করতে চাইলে শুধু **`maps/`** ফোল্ডারের ভেতরের **`INTL_WORLD_BASE_MAP_V1_data.json`** (বা `central-map.html`) ফাইলটি বদলে দিন। `international/civilization.html` বা অন্য কোনো ফাইল আর বদলাতে হবে না—সবগুলো নিজে থেকেই নতুন ম্যাপ পেয়ে যাবে।
