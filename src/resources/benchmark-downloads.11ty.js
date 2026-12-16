const guides = Object.values(require('../_data/benchmarkGuides'));
module.exports = class {
  data(){return {pagination:{data:'records',size:1,alias:'guide'},records:guides,layout:false,eleventyExcludeFromCollections:true,permalink:data=>'/assets/downloads/'+data.guide.slug+'.csv'};}
  render({guide:g}){
    const records = [g.headers.concat(['Source links','Checked']), ...g.rows.map(r=>r.slice(0,5).concat([r[5].map(x=>new URL(x[1],'https://www.callteam.ca').href).join(' | '),'2026-12-15']))];
    return '\uFEFF'+records.map(r=>r.map(c=>'"'+c.replace(/"/g,'""')+'"').join(',')).join('\r\n')+'\r\n';
  }
};
