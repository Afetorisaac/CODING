import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { Task } from '../types';

export const generateTimetablePDF = (tasks: Task[]) => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // Define standard time slots for a clean "Excel" look
  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
    '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'
  ];

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 297, 40, 'F');
  
  doc.setFontSize(24);
  doc.setTextColor(251, 191, 36);
  doc.setFont('helvetica', 'bold');
  doc.text('LAW-VIC STRATEGIC OPERATIONAL MATRIX', 14, 20);
  
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.text('HYPER-PERFORMANCE SCHEDULE & ROUTINE OPTIMIZATION', 14, 28);
  doc.text(`SYSTEM CLOCK: ${new Date().toLocaleString().toUpperCase()}`, 220, 28);

  const tableData = days.map(day => {
    const row: any = [day.toUpperCase()];
    timeSlots.forEach(slot => {
      // Find tasks that start in this hour slot
      const task = tasks.find(t => t.day === day && t.time.includes(slot.split(':')[0]) && t.time.includes(slot.split(' ')[1]));
      row.push(task ? `${task.title.toUpperCase()}\n[${task.category.toUpperCase()}]` : '');
    });
    return row;
  });

  (doc as any).autoTable({
    startY: 45,
    head: [['TIMELINE', ...timeSlots]],
    body: tableData,
    theme: 'grid',
    headStyles: { 
        fillColor: [30, 27, 75], 
        textColor: [251, 191, 36], 
        fontSize: 7, 
        fontStyle: 'bold',
        halign: 'center',
        valign: 'middle'
    },
    bodyStyles: { 
        fontSize: 6, 
        cellPadding: 3, 
        textColor: [51, 65, 85],
        lineColor: [226, 232, 240],
        lineWidth: 0.1
    },
    columnStyles: { 
        0: { 
            fontStyle: 'bold', 
            fillColor: [241, 245, 249], 
            textColor: [30, 27, 75],
            cellWidth: 25
        } 
    },
    styles: {
        overflow: 'linebreak',
        cellWidth: 'auto'
    }
  });

  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text('CONFIDENTIAL // LAW-VIC MISSION CONTROL // QUANTUM ENCRYPTED OUTPUT', 14, doc.internal.pageSize.height - 10);

  doc.save('LAW-VIC-Strategic-Timetable.pdf');
};

export const generateCompletedTasksPDF = (tasks: Task[]) => {
  const doc = new jsPDF();
  const completedTasks = tasks.filter(t => t.completed);

  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 40, 'F');

  doc.setFontSize(20);
  doc.setTextColor(251, 191, 36);
  doc.setFont('helvetica', 'bold');
  doc.text('MISSION DEBRIEF: ARCHIVED VICTORIES', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(`TOTAL OBJECTIVES SECURED: ${completedTasks.length}`, 14, 30);
  doc.text(`GENERATED: ${new Date().toLocaleDateString().toUpperCase()}`, 150, 30);

  const tableData = completedTasks.map(t => [
    t.day.toUpperCase(),
    t.time,
    t.title.toUpperCase(),
    t.category.toUpperCase(),
    t.priority,
    'SECURED'
  ]);

  (doc as any).autoTable({
    startY: 45,
    head: [['DAY', 'TIME', 'OBJECTIVE', 'DOMAIN', 'PRIORITY', 'STATUS']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [30, 27, 75], textColor: [251, 191, 36], fontSize: 9 },
    bodyStyles: { fontSize: 8 },
    columnStyles: {
        5: { fontStyle: 'bold', textColor: [16, 185, 129] }
    }
  });

  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text('INTERNAL USE ONLY // LAW-VIC PERFORMANCE ANALYTICS', 14, doc.internal.pageSize.height - 10);

  doc.save('LAW-VIC-Victory-Log.pdf');
};

