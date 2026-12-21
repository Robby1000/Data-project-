const status = document.getElementById('status');

fetch('data/yourdataset.csv')
  .then(response => {
    if (!response.ok) {
      throw new Error(`Could not load the CSV (${response.status}).`);
    }
    return response.text();
  })
  .then(csv => {
    const content = csv.trim();
    if (!content) {
      status.textContent = 'The CSV is empty. Add a header row and data to data/yourdataset.csv.';
      return;
    }

    const rows = content.split(/\r?\n/).slice(1);
    const labels = [];
    const values = [];

    rows.forEach(row => {
      const cols = row.split(',');
      if (cols.length >= 2 && cols[0].trim() && Number.isFinite(Number(cols[1]))) {
        labels.push(cols[0].trim());
        values.push(Number(cols[1]));
      }
    });

    if (labels.length === 0) {
      status.textContent = 'No chart data found. The CSV needs a label column and a numeric value column.';
      return;
    }

    const ctx = document.getElementById('myChart').getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'My Dataset',
          data: values,
          borderWidth: 1
        }]
      }
    });
  })
  .catch(error => {
    status.textContent = error.message;
    console.error(error);
  });

