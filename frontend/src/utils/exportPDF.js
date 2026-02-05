import jsPDF from "jspdf";

export const exportPDF = (score) => {

  const doc = new jsPDF();

  doc.text("Cricket Match Report", 20, 20);

  doc.text(`Score: ${score.runs}/${score.wickets}`, 20, 40);
  doc.text(`Overs: ${score.overs}.${score.balls}`, 20, 50);

  doc.text(`Run Rate: ${score.runRate}`, 20, 60);

  doc.save("match-report.pdf");
};
