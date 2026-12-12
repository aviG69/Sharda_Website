export default function Batches() {
  const batches = [
    { grade: 8, batchName: "Batch A", time: "4:00 PM - 5:30 PM", capacity: "52 students" },
    { grade: 8, batchName: "Batch B", time: "5:45 PM - 7:15 PM", capacity: "47 students" },
    { grade: 9, batchName: "Batch A", time: "3:00 PM - 4:30 PM", capacity: "54 students" },
    { grade: 9, batchName: "Batch B", time: "5:45 PM - 7:15 PM", capacity: "49 students" },
    { grade: 10, batchName: "Batch A", time: "3:30 PM - 5:00 PM", capacity: "51 students" },
    { grade: 10, batchName: "Batch B", time: "5:15 PM - 6:45 PM", capacity: "55 students" },
    { grade: 11, batchName: "Batch A", time: "2:00 PM - 3:30 PM", capacity: "53 students" },
    { grade: 11, batchName: "Batch B", time: "4:00 PM - 5:30 PM", capacity: "48 students" },
    { grade: 12, batchName: "Batch A", time: "2:30 PM - 4:00 PM", capacity: "50 students" },
    { grade: 12, batchName: "Batch B", time: "5:00 PM - 6:30 PM", capacity: "40 students" },
  ];

  return (
    <div className="batches-page">
      <header className="batches-header">
        <h1 className="type-title1 text-label mb-3">Our Batches</h1>
        <p className="type-body text-secondary max-w-3xl mx-auto">
          Explore our carefully organized batches for different grade levels. Each batch is
          designed to provide focused attention and optimal learning outcomes.
        </p>
      </header>

      <div className="grid batches-grid">
        {batches.map((batch, index) => (
          <article key={index} className="card batch-card">
            <h3 className="text-blue">Grade {batch.grade}</h3>
            <h4>{batch.batchName}</h4>
            <p>
              <strong>Time:</strong> {batch.time}
            </p>
            <p>
              <strong>Capacity:</strong> {batch.capacity}
            </p>
          </article>
        ))}
      </div>

      <div className="batches-cta">
        <button className="btn-tertiary">Learn More</button>
      </div>
    </div>
  );
}