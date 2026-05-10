export const determineColumnType = (values) => {
  let numericCount = 0;
  let dateCount = 0;
  let validCount = 0;
  let uniqueValues = new Set();

  values.forEach((val) => {
    if (val === null || val === undefined || val === '') return;
    validCount++;
    uniqueValues.add(val);

    if (!isNaN(Number(val))) {
      numericCount++;
    } else if (!isNaN(Date.parse(val))) {
      dateCount++;
    }
  });

  if (validCount === 0) return 'unrecorded';

  // If more than 80% are numeric, treat as numeric
  if (numericCount / validCount > 0.8) return 'numeric';

  // If more than 80% are dates, treat as date
  if (dateCount / validCount > 0.8) return 'date';

  // If few unique values relative to total, treat as categorical
  if (uniqueValues.size < 15 || uniqueValues.size / validCount < 0.2) return 'categorical';

  return 'text';
};

export const analyzeData = (data, columns) => {
  const analytics = {};

  columns.forEach((col) => {
    const values = data.map((row) => row[col.name]);
    const type = col.type;

    if (type === 'numeric') {
      const numbers = values
        .map((v) => Number(v))
        .filter((v) => !isNaN(v));
      
      const sum = numbers.reduce((a, b) => a + b, 0);
      const avg = numbers.length ? sum / numbers.length : 0;
      
      // Histogram data (frequency distribution)
      const bins = {};
      numbers.forEach((num) => {
        const bin = Math.floor(num); // simple binning
        bins[bin] = (bins[bin] || 0) + 1;
      });

      const chartData = Object.entries(bins)
        .map(([key, val]) => ({ name: key, count: val }))
        .sort((a, b) => Number(a.name) - Number(b.name))
        .slice(0, 20); // Limit to top 20 bins

      analytics[col.name] = { avg, chartData };
    } 
    else if (type === 'categorical' || type === 'text') {
      const counts = {};
      values.forEach((v) => {
        const val = (v === null || v === undefined || v === '') ? 'Unrecorded' : String(v).trim();
        counts[val] = (counts[val] || 0) + 1;
      });

      const chartData = Object.entries(counts)
        .map(([key, val]) => ({ name: key, count: val }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 15); // Top 15 categories

      analytics[col.name] = { chartData };
    }
    // basic date handling could go here
  });

  return analytics;
};
