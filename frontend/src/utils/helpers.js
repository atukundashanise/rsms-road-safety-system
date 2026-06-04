
export const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-UG') : '-';
export const formatDateTime = (d) => d ? new Date(d).toLocaleString('en-UG') : '-';
export const formatCurrency = (n) => n !== undefined ? `UGX ${Number(n).toLocaleString()}` : '-';
export const severityColor = (s) => ({ minor:'#2ec27e', moderate:'#f5c400', serious:'#fb923c', fatal:'#e63946' })[s] || '#888';
export const statusBadge = (s) => {
  const map = { open:'#2ec27e', closed:'#888', pending:'#f5c400', investigating:'#4dabf7',
                issued:'#fb923c', paid:'#2ec27e', active:'#2ec27e', suspended:'#e63946',
                completed:'#2ec27e', in_progress:'#4dabf7', assigned:'#f5c400' };
  return map[s] || '#888';
};
export const roleLabel = (r) => ({ admin:'Administrator', police:'Traffic Police', driver:'Driver',
  emergency:'Emergency Officer', transport:'Transport Company', public:'Public User' })[r] || r;
