const width = 300;
const height = 200;
const margin = { top: 20, right: 20, bottom: 30, left: 40 };

/* =========================
   PRODUKSI PER TAHUN
========================= */
fetch('/api/produksi')
  .then(res => res.json())
  .then(data => {
    barChart(data);
    lineChart(data);
    pieChart(data);
    areaChart(data);
  });

/* =========================
   LUAS PANEN
========================= */
fetch('/api/luas')
  .then(res => res.json())
  .then(data => {
    donutChart(data);
    horizontalBar(data);
  });

/* =========================
   TABEL
========================= */
fetch('/api/tabel')
  .then(res => res.json())
  .then(data => {
    const tbody = document.getElementById('data-table');
    tbody.innerHTML = '';
    data.forEach(d => {
      tbody.innerHTML += `
        <tr>
          <td>${d.nama_petani}</td>
          <td>${d.desa}</td>
          <td>${d.tahun}</td>
          <td>${d.hasil_panen}</td>
          <td>${d.luas_panen}</td>
        </tr>`;
    });
  });

/* ===== BAR ===== */
function barChart(data) {
  const svg = d3.select('#chart1');
  svg.selectAll('*').remove();

  const x = d3.scaleBand()
    .domain(data.map(d => d.tahun))
    .range([margin.left, width - margin.right])
    .padding(0.3);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.total_produksi)])
    .range([height - margin.bottom, margin.top]);

  svg.selectAll('rect')
    .data(data)
    .enter().append('rect')
    .attr('x', d => x(d.tahun))
    .attr('y', d => y(d.total_produksi))
    .attr('width', x.bandwidth())
    .attr('height', d => height - margin.bottom - y(d.total_produksi))
    .attr('fill', '#198754');
}

/* ===== LINE ===== */
function lineChart(data) {
  const svg = d3.select('#chart2');
  svg.selectAll('*').remove();

  const x = d3.scalePoint()
    .domain(data.map(d => d.tahun))
    .range([margin.left, width - margin.right]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.total_produksi)])
    .range([height - margin.bottom, margin.top]);

  const line = d3.line()
    .x(d => x(d.tahun))
    .y(d => y(d.total_produksi));

  svg.append('path')
    .datum(data)
    .attr('fill', 'none')
    .attr('stroke', '#0d6efd')
    .attr('stroke-width', 2)
    .attr('d', line);
}

/* ===== PIE ===== */
function pieChart(data) {
  const svg = d3.select('#chart3');
  svg.selectAll('*').remove();

  const g = svg.append('g')
    .attr('transform', 'translate(150,100)');

  const pie = d3.pie().value(d => d.total_produksi);
  const arc = d3.arc().innerRadius(0).outerRadius(80);

  g.selectAll('path')
    .data(pie(data))
    .enter().append('path')
    .attr('d', arc)
    .attr('fill', (d,i) => d3.schemeSet2[i]);
}

/* ===== DONUT ===== */
function donutChart(data) {
  const svg = d3.select('#chart4');
  svg.selectAll('*').remove();

  const g = svg.append('g')
    .attr('transform', 'translate(150,100)');

  const pie = d3.pie().value(d => d.total_luas);
  const arc = d3.arc().innerRadius(40).outerRadius(80);

  g.selectAll('path')
    .data(pie(data))
    .enter().append('path')
    .attr('d', arc)
    .attr('fill', (d,i) => d3.schemeCategory10[i]);
}

/* ===== HORIZONTAL BAR ===== */
function horizontalBar(data) {
  const svg = d3.select('#chart5');
  svg.selectAll('*').remove();

  const y = d3.scaleBand()
    .domain(data.map(d => d.desa))
    .range([margin.top, height - margin.bottom])
    .padding(0.3);

  const x = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.total_luas)])
    .range([margin.left, width - margin.right]);

  svg.selectAll('rect')
    .data(data)
    .enter().append('rect')
    .attr('y', d => y(d.desa))
    .attr('x', margin.left)
    .attr('height', y.bandwidth())
    .attr('width', d => x(d.total_luas) - margin.left)
    .attr('fill', '#fd7e14');
}

/* ===== AREA ===== */
function areaChart(data) {
  const svg = d3.select('#chart6');
  svg.selectAll('*').remove();

  const x = d3.scalePoint()
    .domain(data.map(d => d.tahun))
    .range([margin.left, width - margin.right]);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.total_produksi)])
    .range([height - margin.bottom, margin.top]);

  const area = d3.area()
    .x(d => x(d.tahun))
    .y0(height - margin.bottom)
    .y1(d => y(d.total_produksi));

  svg.append('path')
    .datum(data)
    .attr('fill', '#a3cfbb')
    .attr('d', area);
}
