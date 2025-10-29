import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';

export const exportToPdf = async (elementId: string, fileName: string) => {
  const element = document.getElementById(elementId);
  if (!element) {
    toast.error('Could not find the CV element to export.');
    return;
  }

  const toastId = toast.loading('Generating PDF...');

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height],
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${fileName}.pdf`);

    toast.success('PDF downloaded successfully!', { id: toastId });
  } catch (error) {
    console.error('Error generating PDF:', error);
    toast.error('Failed to generate PDF.', { id: toastId });
  }
};
