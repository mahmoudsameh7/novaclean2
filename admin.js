if(!(sessionStorage.getItem("novacleanAdminSessionKey")||localStorage.getItem("novacleanAdminSessionKey"))){window.location.replace("login.html");}

const N8N_BASE="https://sennoh77.app.n8n.cloud/webhook";
const ENDPOINTS={bulk:"/admin/bulk",bookings:"/admin/bookings",updateBooking:"/admin/update",deleteBooking:"/admin/delete-booking",schedule:"/admin/schedule",services:"/admin/services",updateService:"/admin/update-service",deleteService:"/admin/delete-service",invoice:"/invoice",sendJobDetails:"/notify",sendReview:"/notify",reviews:"/reviews",employees:"/admin/employees",expenses:"/admin/expenses",payroll:"/admin/payroll",settings:"/admin/settings",publicSettings:"/settings"};
let TIMES=[];

let bookings=[],services=[],schedule=[],reviews=[],employees=[],expenses=[],payroll=[];
let settings={companyName:"NovaClean",currency:"KWD",phone:"",email:"",address:"",customerSiteUrl:"",workingFrom:"09:00",workingTo:"17:00",defaultLanguage:"ar"};
let currentLanguage=localStorage.getItem("novacleanAdminLanguage")||"ar";
let bookingChart=null,serviceChart=null,financeChart=null,pendingDeleteBookingId=null,uploadedServiceImageData="";

const $=id=>document.getElementById(id);
const i18n={
ar:{businessSuite:"نظام إدارة الأعمال",navAnalytics:"📊 التحليلات",navBookings:"📅 الحجوزات",navEmployees:"👥 الموظفون",navCalendar:"🗓️ التقويم",navPayroll:"💵 الرواتب",navServices:"🧹 الخدمات",navFinance:"💰 المالية",navInvoices:"🧾 الفواتير",navReports:"📈 التقارير",navSettings:"⚙️ الإعدادات",openCustomerSite:"فتح موقع العملاء",logout:"تسجيل الخروج",analyticsTitle:"التحليلات",topSubtitle:"نظرة عامة على أعمال NovaClean",refresh:"🔄 تحديث البيانات",totalBookings:"إجمالي الحجوزات",todayBookings:"حجوزات اليوم",todayRevenue:"إيراد اليوم",monthRevenue:"إيراد الشهر",completed:"مكتمل",cancelled:"ملغي",avgTicket:"متوسط الحجز",completionRate:"نسبة الإكمال",bookingTrend:"الحجوزات",last7Days:"آخر 7 أيام",topServices:"أفضل الخدمات",mostRequested:"الأكثر طلبًا",topEmployees:"أفضل الموظفين",recentBookings:"أحدث الحجوزات",manageBookings:"إدارة الحجوزات",manageBookingsDesc:"بحث، تعديل، تعيين موظف وحالة الحجز",exportCsv:"تصدير CSV",searchBookings:"ابحث بالاسم أو رقم الحجز أو الهاتف",allStatuses:"كل الحالات",allServices:"كل الخدمات",allEmployees:"كل الموظفين",newest:"الأحدث",oldest:"الأقدم",highestPrice:"السعر الأعلى",lowestPrice:"السعر الأقل",bookingId:"الحجز",customer:"العميل",phone:"الهاتف",service:"الخدمة",appointment:"الموعد",price:"السعر",status:"الحالة",employee:"الموظف",actions:"الإجراءات",scheduleManagement:"إدارة المواعيد",scheduleHint:"داخل صفحة الحجوزات لتقليل زحمة القائمة",employeesTitle:"إدارة الموظفين",employeesDesc:"إضافة، تعديل، تفعيل وتعطيل",addEmployee:"إضافة موظف",searchEmployee:"ابحث عن موظف...",employeeName:"الاسم",role:"الدور",assignedJobs:"الحجوزات",servicesTitle:"الخدمات",servicesDesc:"السعر، المدة، الصورة، الوصف والحالة",newService:"خدمة جديدة",grossRevenue:"إجمالي الإيرادات",expenses:"المصروفات",netProfit:"صافي الربح",cashRevenue:"إيراد الكاش",addExpense:"إضافة مصروف",expenseCategory:"الفئة",amount:"المبلغ",date:"التاريخ",notes:"ملاحظات",saveExpense:"حفظ المصروف",recentExpenses:"آخر المصروفات",invoicesTitle:"الفواتير",invoicesDesc:"عرض وطباعة فاتورة أي حجز",openInvoice:"فتح الفاتورة",print:"طباعة",reportsTitle:"التقارير",reportsDesc:"اختر الفترة ثم صدّر التقرير",today:"اليوم",thisWeek:"هذا الأسبوع",thisMonth:"هذا الشهر",thisYear:"هذه السنة",tomorrow:"غدًا",custom:"مخصص",apply:"تطبيق",exportPdf:"تصدير PDF",rating:"التقييم",employee1:"الموظف الأول",employee2:"الموظف الثاني (اختياري)",customerSiteUrl:"رابط موقع العملاء",revenue:"الإيراد",bookingsCount:"عدد الحجوزات",cancellationRate:"نسبة الإلغاء",averageOrder:"متوسط الحجز",settingsTitle:"الإعدادات",settingsDesc:"إعدادات الشركة العامة داخل هذا الجهاز",companyName:"اسم الشركة",currency:"العملة",companyPhone:"هاتف الشركة",address:"العنوان",workingFrom:"العمل من",workingTo:"العمل حتى",defaultLanguage:"اللغة الافتراضية",saveSettings:"حفظ الإعدادات",bookingDetails:"تفاصيل الحجز",editBooking:"تعديل الحجز",time:"الوقت",cancelBtn:"إلغاء",saveChanges:"حفظ التعديلات",deleteBooking:"حذف الحجز",deleteForever:"حذف نهائي",saveEmployee:"حفظ الموظف",serviceNameAr:"اسم الخدمة بالعربي *",serviceNameEn:"اسم الخدمة بالإنجليزي *",priceKwd:"السعر (د.ك) *",duration:"المدة بالدقائق",descriptionAr:"الوصف بالعربي",descriptionEn:"الوصف بالإنجليزي",serviceImage:"صورة الخدمة",uploadImage:"📤 رفع صورة",noImage:"لم يتم اختيار صورة",saveService:"حفظ الخدمة",testServiceSync:"اختبار ظهور الخدمات بالموقع",expenseManager:"إدارة المصروفات",expenseManagerDesc:"إضافة وتعديل وحذف وتصفية المصروفات",paymentMethod:"طريقة الدفع",cancelEdit:"إلغاء التعديل",savePdf:"حفظ PDF",allCategories:"كل الفئات",financeTrend:"الإيرادات مقابل المصروفات",calendarTitle:"التقويم والجدول",calendarDesc:"عرض الحجوزات حسب اليوم أو الأسبوع والموظف",dayView:"يومي",weekView:"أسبوعي",payrollTitle:"رواتب الموظفين",payrollDesc:"الراتب الأساسي والبونص والخصومات وصافي الراتب",payrollGross:"إجمالي الرواتب",payrollBonuses:"البونص",payrollDeductions:"الخصومات",payrollNet:"صافي الرواتب",baseSalary:"الراتب الأساسي",bonus:"البونص",deduction:"الخصم",completedJobs:"المهام المكتملة",netSalary:"الصافي",availability:"التوفر"},
en:{businessSuite:"Business Suite",navAnalytics:"📊 Analytics",navBookings:"📅 Bookings",navEmployees:"👥 Employees",navCalendar:"🗓️ Calendar",navPayroll:"💵 Payroll",navServices:"🧹 Services",navFinance:"💰 Finance",navInvoices:"🧾 Invoices",navReports:"📈 Reports",navSettings:"⚙️ Settings",openCustomerSite:"Open Customer Site",logout:"Logout",analyticsTitle:"Analytics",topSubtitle:"NovaClean business overview",refresh:"🔄 Refresh Data",totalBookings:"Total Bookings",todayBookings:"Today's Bookings",todayRevenue:"Today's Revenue",monthRevenue:"Monthly Revenue",completed:"Completed",cancelled:"Cancelled",avgTicket:"Average Booking",completionRate:"Completion Rate",bookingTrend:"Bookings",last7Days:"Last 7 Days",topServices:"Top Services",mostRequested:"Most Requested",topEmployees:"Top Employees",recentBookings:"Recent Bookings",manageBookings:"Manage Bookings",manageBookingsDesc:"Search, edit, assign employee and update status",exportCsv:"Export CSV",searchBookings:"Search name, booking ID or phone",allStatuses:"All Statuses",allServices:"All Services",allEmployees:"All Employees",newest:"Newest",oldest:"Oldest",highestPrice:"Highest Price",lowestPrice:"Lowest Price",bookingId:"Booking ID",customer:"Customer",phone:"Phone",service:"Service",appointment:"Appointment",price:"Price",status:"Status",employee:"Employee",actions:"Actions",scheduleManagement:"Schedule Management",scheduleHint:"Kept inside Bookings to simplify navigation",employeesTitle:"Employee Management",employeesDesc:"Add, edit, activate and deactivate",addEmployee:"Add Employee",searchEmployee:"Search employee...",employeeName:"Name",role:"Role",assignedJobs:"Assigned Jobs",servicesTitle:"Services",servicesDesc:"Price, duration, image, description and status",newService:"New Service",grossRevenue:"Gross Revenue",expenses:"Expenses",netProfit:"Net Profit",cashRevenue:"Cash Revenue",addExpense:"Add Expense",expenseCategory:"Category",amount:"Amount",date:"Date",notes:"Notes",saveExpense:"Save Expense",recentExpenses:"Recent Expenses",invoicesTitle:"Invoices",invoicesDesc:"Open and print any booking invoice",openInvoice:"Open Invoice",print:"Print",reportsTitle:"Reports",reportsDesc:"Choose a period and export the report",today:"Today",thisWeek:"This Week",thisMonth:"This Month",thisYear:"This Year",tomorrow:"Tomorrow",custom:"Custom",apply:"Apply",exportPdf:"Export PDF",rating:"Rating",employee1:"Employee 1",employee2:"Employee 2 (optional)",customerSiteUrl:"Customer Site URL",revenue:"Revenue",bookingsCount:"Bookings",cancellationRate:"Cancellation Rate",averageOrder:"Average Booking",settingsTitle:"Settings",settingsDesc:"General company settings stored on this device",companyName:"Company Name",currency:"Currency",companyPhone:"Company Phone",address:"Address",workingFrom:"Working From",workingTo:"Working To",defaultLanguage:"Default Language",saveSettings:"Save Settings",bookingDetails:"Booking Details",editBooking:"Edit Booking",time:"Time",cancelBtn:"Cancel",saveChanges:"Save Changes",deleteBooking:"Delete Booking",deleteForever:"Delete Forever",saveEmployee:"Save Employee",serviceNameAr:"Arabic Service Name *",serviceNameEn:"English Service Name *",priceKwd:"Price (KWD) *",duration:"Duration (minutes)",descriptionAr:"Arabic Description",descriptionEn:"English Description",serviceImage:"Service Image",uploadImage:"📤 Upload Image",noImage:"No Image Selected",saveService:"Save Service",testServiceSync:"Test customer-site sync",expenseManager:"Expense Management",expenseManagerDesc:"Add, edit, delete and filter expenses",paymentMethod:"Payment Method",cancelEdit:"Cancel Edit",savePdf:"Save PDF",allCategories:"All Categories",financeTrend:"Revenue vs Expenses",calendarTitle:"Calendar & Schedule",calendarDesc:"View bookings by day, week and employee",dayView:"Day",weekView:"Week",payrollTitle:"Employee Payroll",payrollDesc:"Base salary, bonus, deductions and net salary",payrollGross:"Gross Salaries",payrollBonuses:"Bonuses",payrollDeductions:"Deductions",payrollNet:"Net Payroll",baseSalary:"Base Salary",bonus:"Bonus",deduction:"Deduction",completedJobs:"Completed Jobs",netSalary:"Net Salary",availability:"Availability"}
};
function t(k){return i18n[currentLanguage][k]||k}
function money(v){return currentLanguage==="ar"?`${Number(v||0).toFixed(3)} ${settings.currency==="KWD"?"د.ك":settings.currency}`:`${settings.currency} ${Number(v||0).toFixed(3)}`}
function toast(text){const e=$("toast");e.textContent=text;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2400)}
function getKey(){const key=sessionStorage.getItem("novacleanAdminSessionKey")||localStorage.getItem("novacleanAdminSessionKey")||"";if(!key){window.location.replace("login.html");throw new Error("Not logged in")}return key}
async function request(path,options={},cfg={admin:true,expect:"json"}){const headers=cfg.admin?{"Content-Type":"application/json","x-admin-key":getKey(),...(options.headers||{})}:{"Content-Type":"application/json",...(options.headers||{})};const res=await fetch(`${N8N_BASE}${path}`,{...options,headers});if(res.status===401||res.status===403){sessionStorage.removeItem("novacleanAdminSessionKey");localStorage.removeItem("novacleanAdminSessionKey");window.location.replace("login.html");throw new Error("Session expired")}if(!res.ok){let m=`HTTP ${res.status}`;try{const d=await res.json();m=d.messageAr||d.messageEn||d.message||m}catch{}throw new Error(m)}if(cfg.expect==="text")return res.text();const ct=res.headers.get("content-type")||"";if(ct.includes("json"))return res.json();const tx=await res.text();try{return JSON.parse(tx)}catch{return tx}}
const arr=d=>Array.isArray(d)?d:Array.isArray(d?.data)?d.data:Array.isArray(d?.rows)?d.rows:[];
function normalizeBookings(d){return Array.isArray(d?.bookings)?d.bookings:arr(d)}
function normalizeServices(d){return Array.isArray(d?.services)?d.services:arr(d)}
function normalizeSchedule(d){return Array.isArray(d?.schedule)?d.schedule:arr(d)}
function serviceIdOf(x){return x.serviceId??x.id??""}
function servicePriceOf(x){return x.priceKWD??x.price??0}
function serviceImageOf(x){return x.imageUrl||x.image||"https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=82"}
function statusClass(s){if(s==="Completed")return"completed";if(s==="Cancelled")return"cancelled";if(s==="Pending Payment"||s==="Pending")return"pending";return"confirmed"}
function esc(v){return String(v||"").replace(/'/g,"\\'")}

function normalizeAssignedEmployees(b){
  if(Array.isArray(b.assignedEmployees)) return b.assignedEmployees;
  if(typeof b.assignedEmployees==="string"){
    try{
      const parsed=JSON.parse(b.assignedEmployees);
      if(Array.isArray(parsed)) return parsed;
    }catch{}
  }
  const legacyName=b.assignedEmployee||b.assignedEmployeeName||"";
  const legacyId=b.assignedEmployeeId||"";
  return legacyName?[{employeeId:legacyId,employeeName:legacyName,email:""}]:[];
}
function assignedEmployeeNames(b){
  return normalizeAssignedEmployees(b).map(e=>e.employeeName||e.name).filter(Boolean).join(" + ");
}
function employeeById(id){return employees.find(e=>String(e.id)===String(id))}
function reviewStatsForEmployee(id){
  const rows=reviews.filter(r=>String(r.employeeId)===String(id));
  const avg=rows.length?rows.reduce((s,r)=>s+Number(r.rating||0),0)/rows.length:0;
  return {count:rows.length,avg};
}



function normalizeSettings(raw){const row=Array.isArray(raw)?raw[0]:(raw?.settings||raw?.data||raw?.row||raw||{});return {companyName:row.companyName||"NovaClean",currency:row.currency||"KWD",phone:row.phone||row.companyPhone||"",email:row.email||"",address:row.address||"",customerSiteUrl:row.customerSiteUrl||"",workingFrom:row.workingFrom||"09:00",workingTo:row.workingTo||"17:00",defaultLanguage:row.defaultLanguage||"ar"}}
function buildWorkingTimes(from=settings.workingFrom,to=settings.workingTo,step=60){const toMin=v=>{const [h,m]=String(v||"00:00").split(":").map(Number);return h*60+m},fmt=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,out=[];for(let n=toMin(from);n<toMin(to);n+=step)out.push(fmt(n));return out}
function refreshWorkingTimes(){TIMES=buildWorkingTimes(settings.workingFrom,settings.workingTo,60)}
function serviceDurationForBooking(b){const s=services.find(x=>String(serviceIdOf(x))===String(b?.serviceId)||(x.nameAr&&x.nameAr===b?.serviceName)||(x.nameEn&&x.nameEn===b?.serviceName));return Number(b?.durationMinutes||s?.durationMinutes||60)}
function intervalsOverlap(dateA,timeA,durA,dateB,timeB,durB){if(dateA!==dateB)return false;const mins=v=>{const [h,m]=String(v||"00:00").split(":").map(Number);return h*60+m},a=mins(timeA),b=mins(timeB);return a<b+Number(durB||60)&&b<a+Number(durA||60)}
function employeeBusyAt(employeeId,date,time,duration=60,excludeBookingId=""){return bookings.some(b=>String(b.bookingId)!==String(excludeBookingId)&&b.status!=="Cancelled"&&normalizeAssignedEmployees(b).some(a=>String(a.employeeId)===String(employeeId)||employeeById(employeeId)?.name===a.employeeName)&&intervalsOverlap(date,time,duration,b.date,b.time,serviceDurationForBooking(b)))}
async function loadEmployees(){employees=arr(await request(`${ENDPOINTS.employees}?_=${Date.now()}`))}
async function loadExpenses(){expenses=arr(await request(`${ENDPOINTS.expenses}?_=${Date.now()}`))}
async function loadPayroll(){payroll=arr(await request(`${ENDPOINTS.payroll}?_=${Date.now()}`))}
async function loadSettings(){settings=normalizeSettings(await request(`${ENDPOINTS.settings}?_=${Date.now()}`));refreshWorkingTimes()}
function apiAction(path,action,payload={}){return request(path,{method:"POST",body:JSON.stringify({action,...payload})})}
let confirmActionHandler=null;
function askConfirm({title,text,confirmText}){return new Promise(resolve=>{confirmActionHandler=resolve;$("confirmActionTitle").textContent=title;$("confirmActionText").textContent=text;$("confirmActionOk").textContent=confirmText;$("confirmActionCancel").textContent=currentLanguage==="ar"?"إلغاء":"Cancel";openModal("confirmActionModal")})}
$("confirmActionCancel").onclick=()=>{closeModal("confirmActionModal");confirmActionHandler?.(false);confirmActionHandler=null};
$("confirmActionOk").onclick=()=>{closeModal("confirmActionModal");confirmActionHandler?.(true);confirmActionHandler=null};

async function loadBookings(){bookings=normalizeBookings(await request(`${ENDPOINTS.bookings}?_=${Date.now()}`))}
async function loadServices(){services=normalizeServices(await request(`${ENDPOINTS.services}?_=${Date.now()}`)).filter(x=>x.active!==false)}

async function loadReviews(){
  try{reviews=arr(await request(`${ENDPOINTS.reviews}?_=${Date.now()}`));}
  catch(e){console.warn("Reviews endpoint not ready",e);reviews=[];}
}

async function loadSchedule(){const d=$("scheduleDate")?.value||new Date().toISOString().slice(0,10),raw=await request(`${ENDPOINTS.schedule}?date=${encodeURIComponent(d)}`);schedule=normalizeSchedule(raw);if(!schedule.length&&raw&&typeof raw==="object"){const blocked=Array.isArray(raw.blockedTimes)?raw.blockedTimes:Array.isArray(raw.blocked)?raw.blocked:[];schedule=blocked.map(time=>({date:d,time,status:"Blocked"}))}}
async function loadAllViaBulk(){
  const data=await request(`${ENDPOINTS.bulk}?_=${Date.now()}`);
  bookings=normalizeBookings(data.bookings||[]);
  services=normalizeServices(data.services||[]).filter(x=>x.active!==false);
  schedule=normalizeSchedule(data.schedule||[]);
  reviews=arr(data.reviews||[]);
  employees=arr(data.employees||[]);
  expenses=arr(data.expenses||[]);
  payroll=arr(data.payroll||[]);
  settings=normalizeSettings(data.settings||{});
}
async function loadAllViaLegacyCalls(){
  const results=await Promise.allSettled([loadBookings(),loadServices(),loadSchedule(),loadReviews(),loadEmployees(),loadExpenses(),loadPayroll(),loadSettings()]);
  const failed=results.filter(x=>x.status==="rejected");
  if(failed.length){console.warn(failed.map(x=>x.reason?.message));toast(currentLanguage==="ar"?"بعض مسارات n8n الجديدة غير جاهزة — راجع N8N_V4_SETUP":"Some new n8n endpoints are not ready — see N8N_V4_SETUP")}
}
async function loadAll(){
  try{
    await loadAllViaBulk();
  }catch(e){
    console.warn("Bulk endpoint unavailable, falling back to per-table requests",e);
    await loadAllViaLegacyCalls();
  }
  refreshWorkingTimes();
  renderAll();
}

function renderAnalytics(){const today=new Date().toISOString().slice(0,10),month=today.slice(0,7),valid=bookings.filter(x=>x.status!=="Cancelled"),completed=bookings.filter(x=>x.status==="Completed").length,cancelled=bookings.filter(x=>x.status==="Cancelled").length,revenue=bookings.filter(x=>["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0),todayRev=bookings.filter(x=>x.date===today&&["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0),monthRev=bookings.filter(x=>String(x.date||"").startsWith(month)&&["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0),avg=valid.length?revenue/valid.length:0;$("totalBookings").textContent=bookings.length;$("todayBookings").textContent=valid.filter(x=>x.date===today).length;$("todayRevenue").textContent=money(todayRev);$("monthRevenue").textContent=money(monthRev);$("completedBookings").textContent=completed;$("cancelledBookings").textContent=cancelled;$("avgTicket").textContent=money(avg);$("completion").textContent=bookings.length?`${Math.round(completed/bookings.length*100)}%`:"0%";
 const labels=[],values=[];for(let i=-6;i<=0;i++){const d=new Date();d.setDate(d.getDate()+i);const k=d.toISOString().slice(0,10);labels.push(d.toLocaleDateString(currentLanguage==="ar"?"ar-KW":"en-KW",{weekday:"short"}));values.push(valid.filter(x=>x.date===k).length)}
 if(bookingChart)bookingChart.destroy();bookingChart=new Chart($("bookingsChart"),{type:"line",data:{labels,datasets:[{data:values,label:t("bookingTrend"),tension:.35,fill:true}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}});
 const counts={};valid.forEach(x=>counts[x.serviceName||"-"]=(counts[x.serviceName||"-"]||0)+1);if(serviceChart)serviceChart.destroy();serviceChart=new Chart($("servicesChart"),{type:"doughnut",data:{labels:Object.keys(counts),datasets:[{data:Object.values(counts)}]},options:{plugins:{legend:{position:"bottom"}}}});
 const empCounts={};bookings.forEach(x=>normalizeAssignedEmployees(x).forEach(e=>{const n=e.employeeName||e.name||"-";empCounts[n]=(empCounts[n]||0)+1}));$("topEmployeesList").innerHTML=Object.entries(empCounts).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,c])=>`<div class="kpi-row"><strong>${n}</strong><span>${c}</span></div>`).join("")||`<div class="empty">—</div>`;
 $("recentBookingsList").innerHTML=bookings.slice().sort((a,b)=>String(b.createdAtIso||"").localeCompare(String(a.createdAtIso||""))).slice(0,5).map(x=>`<div class="kpi-row"><strong>${x.customerName||"-"}</strong><span>${x.date||"-"} ${x.time||""}</span></div>`).join("")||`<div class="empty">—</div>`;
}
function populateBookingFilters(){const sv=$("serviceFilter"),ev=$("employeeFilter"),sval=sv.value,evalv=ev.value;sv.innerHTML=`<option value="">${t("allServices")}</option>`+[...new Set(bookings.map(x=>x.serviceName).filter(Boolean))].map(v=>`<option>${v}</option>`).join("");ev.innerHTML=`<option value="">${t("allEmployees")}</option>`+employees.filter(x=>x.active!==false).map(e=>`<option>${e.name}</option>`).join("");sv.value=sval;ev.value=evalv}
function getFilteredBookings(){const q=$("bookingSearch").value.toLowerCase(),s=$("statusFilter").value,svc=$("serviceFilter").value,emp=$("employeeFilter").value,from=$("dateFrom").value,to=$("dateTo").value,sort=$("sortFilter").value;let rows=bookings.filter(x=>(!q||`${x.bookingId||""} ${x.customerName||""} ${x.phone||""}`.toLowerCase().includes(q))&&(!s||x.status===s)&&(!svc||x.serviceName===svc)&&(!emp||assignedEmployeeNames(x).split(" + ").includes(emp))&&(!from||x.date>=from)&&(!to||x.date<=to));rows.sort((a,b)=>sort==="oldest"?String(a.date||"").localeCompare(String(b.date||"")):sort==="high"?Number(b.priceKWD||0)-Number(a.priceKWD||0):sort==="low"?Number(a.priceKWD||0)-Number(b.priceKWD||0):String(b.date||"").localeCompare(String(a.date||"")));return rows}
function renderBookings(){populateBookingFilters();$("bookingRows").innerHTML=getFilteredBookings().map(x=>`<tr><td>${x.bookingId||"-"}</td><td>${x.customerName||"-"}</td><td>${x.phone||"-"}</td><td>${x.serviceName||"-"}</td><td>${x.date||"-"} — ${x.time||"-"}</td><td>${money(x.priceKWD)}</td><td><span class="badge ${statusClass(x.status)}">${x.status||"-"}</span></td><td>${assignedEmployeeNames(x)||"-"}</td><td><div class="actions"><button onclick="viewBooking('${esc(x.bookingId)}')">👁️</button><button onclick="editBooking('${esc(x.bookingId)}')">✏️</button><button onclick="setStatus('${esc(x.bookingId)}','Completed')">🏁</button><button onclick="setStatus('${esc(x.bookingId)}','Cancelled')">❌</button><button onclick="sendJobDetails('${esc(x.bookingId)}')" title="Send Job Details">📧</button><button onclick="openInvoice('${esc(x.bookingId)}')">🧾</button><button onclick="openDeleteBooking('${esc(x.bookingId)}')">🗑️</button></div></td></tr>`).join("")||`<tr><td colspan="9" class="empty">—</td></tr>`}
window.setStatus=async(id,status)=>{
  try{
    await request(ENDPOINTS.updateBooking,{method:"POST",body:JSON.stringify({bookingId:id,status})});
    if(status==="Completed"){
      const b=bookings.find(x=>String(x.bookingId)===String(id));
      if(b && normalizeAssignedEmployees(b).length && (b.email||b.gmail)){
        try{
          const base=(settings.customerSiteUrl||window.location.origin).replace(/\/$/,"");
          await request(ENDPOINTS.sendReview,{
            method:"POST",
            body:JSON.stringify({
              action:"send-review",
              bookingId:id,
              customerName:b.customerName||"",
              customerEmail:b.email||b.gmail||"",
              language:b.language||"ar",
              reviewUrl:`${base}/review.html?bookingId=${encodeURIComponent(id)}`
            })
          },{admin:false});
        }catch(err){
          console.warn("Booking completed but review email could not be sent",err);
          toast(currentLanguage==="ar"?"تم الإكمال، لكن رسالة التقييم لم تُرسل":"Completed, but review email was not sent");
        }
      }
    }
    toast("✓");await loadAll();
  }catch(e){toast(e.message)}
}
window.viewBooking=id=>{
  const x=bookings.find(b=>String(b.bookingId)===String(id));if(!x)return;
  const addressParts=[
    x.governorate,x.area,x.block?`Block ${x.block}`:"",x.avenue?`Avenue ${x.avenue}`:"",
    x.street?`Street ${x.street}`:"",x.buildingNumber?`No. ${x.buildingNumber}`:"",
    x.floor?`Floor ${x.floor}`:"",x.apartment?`Apt ${x.apartment}`:""
  ].filter(Boolean).join(" - ") || x.address || "-";
  const maps=x.googleMapsUrl?`<a href="${x.googleMapsUrl}" target="_blank" rel="noopener">Open Google Maps ↗</a>`:"-";
  const f=[["bookingId",x.bookingId],["customer",x.customerName],["phone",x.phone],["Email",x.email||x.gmail],["service",x.serviceName],["date",x.date],["time",x.time],["price",money(x.priceKWD)],["status",x.status],["employee",assignedEmployeeNames(x)],["notes",x.notes],["address",addressParts],["Google Maps",maps]];
  $("bookingDetailsBody").innerHTML=f.map(([k,v])=>`<div class="detail-item"><span>${t(k)}</span><strong>${v||"-"}</strong></div>`).join("");
  openModal("bookingDetailsModal");
}
window.editBooking=id=>{
  const x=bookings.find(b=>String(b.bookingId)===String(id));if(!x)return;
  $("editBookingId").value=x.bookingId;$("editCustomerName").value=x.customerName||"";$("editPhone").value=x.phone||"";$("editEmail").value=x.email||x.gmail||"";
  const assigned=normalizeAssignedEmployees(x);
  const options=`<option value="">-</option>`+employees.filter(e=>e.active!==false).map(e=>`<option value="${e.id}">${e.name} (${e.id})</option>`).join("");
  $("editEmployee1").innerHTML=options;$("editEmployee2").innerHTML=options;
  $("editEmployee1").value=assigned[0]?.employeeId||employees.find(e=>e.name===assigned[0]?.employeeName)?.id||"";
  $("editEmployee2").value=assigned[1]?.employeeId||employees.find(e=>e.name===assigned[1]?.employeeName)?.id||"";
  $("editDate").value=x.date||"";$("editTime").innerHTML=TIMES.map(v=>`<option ${v===x.time?"selected":""}>${v}</option>`).join("");$("editStatus").value=x.status||"Confirmed";$("editNotes").value=x.notes||"";openModal("bookingEditModal")
}
$("bookingEditForm").onsubmit=async e=>{
  e.preventDefault();
  const ids=[$("editEmployee1").value,$("editEmployee2").value].filter(Boolean);
  if(ids.length===2 && ids[0]===ids[1]){toast(currentLanguage==="ar"?"اختر موظفين مختلفين":"Choose two different employees");return}
  const assignedEmployees=ids.map(id=>{const emp=employeeById(id);return emp?{employeeId:emp.id,employeeName:emp.name,email:emp.email||""}:null}).filter(Boolean);
  const newDate=$("editDate").value,newTime=$("editTime").value,currentBookingId=$("editBookingId").value;
  for(const emp of assignedEmployees){const full=employeeById(emp.employeeId);if(full&&full.availability&&full.availability!=="Available"){toast(currentLanguage==="ar"?`${full.name} غير متاح حاليًا`:`${full.name} is not available`);return}const conflict=bookings.some(b=>String(b.bookingId)!==String(currentBookingId)&&b.status!=="Cancelled"&&b.date===newDate&&b.time===newTime&&normalizeAssignedEmployees(b).some(a=>String(a.employeeId)===String(emp.employeeId)||a.employeeName===emp.employeeName));if(conflict){toast(currentLanguage==="ar"?`يوجد تعارض موعد للموظف ${emp.employeeName}`:`Schedule conflict for ${emp.employeeName}`);return}}
  const body={
    bookingId:$("editBookingId").value,
    customerName:$("editCustomerName").value.trim(),
    phone:$("editPhone").value.trim(),
    email:$("editEmail").value.trim(),
    assignedEmployees,
    assignedEmployeeId:assignedEmployees[0]?.employeeId||"",
    assignedEmployee:assignedEmployees[0]?.employeeName||"",
    assignedEmployeeName:assignedEmployees[0]?.employeeName||"",
    date:$("editDate").value,time:$("editTime").value,status:$("editStatus").value,notes:$("editNotes").value
  };
  try{
    await request(ENDPOINTS.updateBooking,{method:"POST",body:JSON.stringify(body)});
    closeModal("bookingEditModal");await loadAll();toast("✓")
  }catch(e){toast(e.message)}
}

window.sendJobDetails=async id=>{
  const b=bookings.find(x=>String(x.bookingId)===String(id));
  if(!b)return;

  const assignedRaw=normalizeAssignedEmployees(b);

  if(!assignedRaw.length){
    toast(currentLanguage==="ar"?"عيّن موظفًا واحدًا على الأقل أولًا":"Assign at least one employee first");
    return;
  }

  // Get the latest employee data from Employee Management.
  // This also fixes old bookings whose assignedEmployees data has no email.
  const assigned=assignedRaw.map(a=>{
    const assignedName=String(a.employeeName||a.name||"").trim();

    const employee=
      employees.find(e=>String(e.id)===String(a.employeeId||"")) ||
      employees.find(e=>String(e.name||"").trim().toLowerCase()===assignedName.toLowerCase());

    return {
      employeeId:employee?.id||a.employeeId||"",
      employeeName:employee?.name||a.employeeName||a.name||"",
      email:employee?.email||a.email||""
    };
  });

  const missing=assigned.filter(e=>!String(e.email||"").trim());

  if(missing.length){
    toast(
      currentLanguage==="ar"
        ? `لا يوجد بريد إلكتروني للموظف: ${missing.map(x=>x.employeeName||x.employeeId).join(", ")}`
        : `Missing email for: ${missing.map(x=>x.employeeName||x.employeeId).join(", ")}`
    );
    return;
  }

  try{
    await request(
      ENDPOINTS.sendJobDetails,
      {
        method:"POST",
        body:JSON.stringify({
          action:"send-job-details",
          bookingId:b.bookingId,
          customerName:b.customerName||"",
          customerPhone:b.phone||"",
          serviceName:b.serviceName||"",
          date:b.date||"",
          time:b.time||"",
          governorate:b.governorate||"",
          area:b.area||"",
          block:b.block||"",
          avenue:b.avenue||"",
          street:b.street||"",
          buildingNumber:b.buildingNumber||"",
          buildingType:b.buildingType||"",
          floor:b.floor||"",
          apartment:b.apartment||"",
          address:b.address||"",
          googleMapsUrl:b.googleMapsUrl||"",
          notes:b.notes||"",
          employees:assigned,
          assignedEmployees:assigned
        })
      },
      {admin:false}
    );

    toast(
      currentLanguage==="ar"
        ? "تم إرسال تفاصيل الحجز للموظف/الموظفين ✓"
        : "Job details sent to employee(s) ✓"
    );
  }catch(e){
    console.error("Send Job Details error:",e);
    toast(e.message);
  }
}

window.openDeleteBooking=id=>{pendingDeleteBookingId=id;$("deleteBookingText").textContent=id;openModal("deleteBookingModal")}
$("confirmDeleteBookingBtn").onclick=async()=>{if(!pendingDeleteBookingId)return;try{await request(ENDPOINTS.deleteBooking,{method:"POST",body:JSON.stringify({bookingId:pendingDeleteBookingId})});closeModal("deleteBookingModal");pendingDeleteBookingId=null;await loadAll();toast("✓")}catch(e){toast(currentLanguage==="ar"?"يجب إنشاء /admin/delete-booking في n8n":"Create /admin/delete-booking in n8n first")}}

function renderSchedule(){const date=$("scheduleDate").value,blocked=schedule.filter(x=>(!x.date||x.date===date)&&String(x.status||"").toLowerCase()==="blocked").map(x=>x.time);$("timeButtons").innerHTML=TIMES.map(time=>`<button class="time-btn ${blocked.includes(time)?"blocked":""}" data-time="${time}">${time} — ${blocked.includes(time)?"Blocked":"Available"}</button>`).join("");document.querySelectorAll(".time-btn").forEach(btn=>btn.onclick=async()=>{const time=btn.dataset.time,isBlocked=blocked.includes(time);try{await request(ENDPOINTS.schedule,{method:"POST",body:JSON.stringify({action:isBlocked?"unblock":"block",date,time,reason:"Dashboard"})});await loadSchedule();renderSchedule();toast("✓")}catch(e){toast(e.message)}})}


function renderEmployees(){const q=$("employeeSearch").value.toLowerCase(),rows=employees.filter(e=>!q||`${e.name||""} ${e.phone||""} ${e.role||""}`.toLowerCase().includes(q));$("employeeRows").innerHTML=rows.map(e=>{const assigned=bookings.filter(b=>normalizeAssignedEmployees(b).some(a=>String(a.employeeId)===String(e.id)||a.employeeName===e.name)).length,rs=reviewStatsForEmployee(e.id);return`<tr><td>${e.name||"-"}<div class="small">${e.id||""}</div></td><td>${e.email||"-"}</td><td>${e.phone||"-"}</td><td>${e.role||"-"}</td><td>${e.active!==false?"Active":"Inactive"}<div class="small">${e.availability||"Available"}</div></td><td>${assigned}</td><td>${rs.count?`⭐ ${rs.avg.toFixed(1)} (${rs.count})`:"-"}</td><td><div class="actions"><button onclick="editEmployee('${e.id}')">✏️</button><button onclick="toggleEmployee('${e.id}')">${e.active!==false?"⛔":"✅"}</button><button onclick="deleteEmployee('${e.id}')">🗑️</button></div></td></tr>`}).join("")||`<tr><td colspan="8" class="empty">—</td></tr>`}
function openEmployeeModal(emp=null){$("employeeEditId").value=emp?.id||"";$("employeeName").value=emp?.name||"";$("employeeEmail").value=emp?.email||"";$("employeePhone").value=emp?.phone||"";$("employeeRole").value=emp?.role||"Cleaner";$("employeeActive").value=emp?.active===false?"false":"true";$("employeeAvailability").value=emp?.availability||"Available";$("employeeBaseSalary").value=Number(emp?.baseSalary||0);openModal("employeeModal")}
window.editEmployee=id=>{const e=employees.find(x=>String(x.id)===String(id));if(e)openEmployeeModal(e)}
window.toggleEmployee=async id=>{const e=employees.find(x=>String(x.id)===String(id));if(!e)return;try{await apiAction(ENDPOINTS.employees,"toggle",{id,active:e.active===false});await loadEmployees();renderEmployees();renderAnalytics();toast("✓")}catch(err){toast(err.message)}}
window.deleteEmployee=async id=>{const e=employees.find(x=>String(x.id)===String(id));if(!e)return;const ok=await askConfirm({title:currentLanguage==="ar"?"حذف الموظف؟":"Delete employee?",text:e.name||id,confirmText:currentLanguage==="ar"?"حذف":"Delete"});if(!ok)return;try{await apiAction(ENDPOINTS.employees,"delete",{id});await loadEmployees();renderEmployees();toast("✓")}catch(err){toast(err.message)}}
$("addEmployeeBtn").onclick=()=>openEmployeeModal();
$("employeeForm").onsubmit=async e=>{e.preventDefault();const existingId=$("employeeEditId").value,emp={id:existingId||`EMP-${Date.now()}`,name:$("employeeName").value.trim(),email:$("employeeEmail").value.trim(),phone:$("employeePhone").value.trim(),role:$("employeeRole").value,active:$("employeeActive").value==="true",availability:$("employeeAvailability").value,baseSalary:Number($("employeeBaseSalary").value||0)};try{await apiAction(ENDPOINTS.employees,existingId?"update":"create",{employee:emp});closeModal("employeeModal");await loadEmployees();renderAll();toast("✓")}catch(err){toast(err.message)}}
$("employeeSearch").oninput=renderEmployees;

async function compressImageFile(file){const raw=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)});const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=raw});const scale=Math.min(1,1200/img.width),c=document.createElement("canvas");c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext("2d").drawImage(img,0,0,c.width,c.height);return c.toDataURL("image/webp",.78)}
function setPreview(src,name=""){uploadedServiceImageData=src||"";const p=$("serviceImagePreview");if(src){p.src=src;p.classList.add("show");$("serviceImageFileName").textContent=name||"Image"}else{p.classList.remove("show");p.removeAttribute("src");$("serviceImageFileName").textContent=t("noImage")}}
function renderServices(){$("serviceCards").innerHTML=services.map(x=>`<article class="service"><img src="${serviceImageOf(x)}"><div class="service-body"><h3>${currentLanguage==="ar"?(x.nameAr||x.nameEn):(x.nameEn||x.nameAr)}</h3><span class="price">${money(servicePriceOf(x))}</span><p>${currentLanguage==="ar"?(x.descriptionAr||x.descriptionEn||""):(x.descriptionEn||x.descriptionAr||"")}</p><div class="actions"><button onclick="editService('${esc(serviceIdOf(x))}')">✏️</button><button onclick="disableService('${esc(serviceIdOf(x))}')">⛔</button></div></div></article>`).join("")||`<div class="empty">—</div>`}
function openServiceModal(service=null){$("serviceEditId").value=service?serviceIdOf(service):"";$("serviceModalTitle").textContent=service?t("editBooking"):t("newService");$("serviceNameAr").value=service?.nameAr||"";$("serviceNameEn").value=service?.nameEn||"";$("servicePrice").value=service?servicePriceOf(service):"";$("serviceDuration").value=service?.durationMinutes||60;$("serviceDescriptionAr").value=service?.descriptionAr||"";$("serviceDescriptionEn").value=service?.descriptionEn||"";const img=service?serviceImageOf(service):"";$("serviceImageUrl").value=String(img).startsWith("data:")?"":img;setPreview(img);openModal("serviceModal")}
window.editService=id=>{const s=services.find(x=>String(serviceIdOf(x))===String(id));if(s)openServiceModal(s)}
window.disableService=async id=>{try{await request(ENDPOINTS.deleteService,{method:"POST",body:JSON.stringify({serviceId:id})});await loadServices();renderServices();toast("✓")}catch(e){toast(e.message)}}
$("addServiceBtn").onclick=()=>openServiceModal();$("uploadServiceImageBtn").onclick=()=>$("serviceImageFile").click();$("serviceImageFile").onchange=async e=>{const f=e.target.files?.[0];if(f)setPreview(await compressImageFile(f),f.name)};$("serviceImageUrl").oninput=e=>{const u=e.target.value.trim();if(u)setPreview(u,"URL")}
$("serviceForm").onsubmit=async e=>{e.preventDefault();const id=$("serviceEditId").value,body={serviceId:id||`service-${Date.now()}`,nameAr:$("serviceNameAr").value.trim(),nameEn:$("serviceNameEn").value.trim(),priceKWD:Number($("servicePrice").value||0),durationMinutes:Number($("serviceDuration").value||60),descriptionAr:$("serviceDescriptionAr").value.trim(),descriptionEn:$("serviceDescriptionEn").value.trim(),imageUrl:uploadedServiceImageData||$("serviceImageUrl").value.trim(),active:true};try{await request(id?ENDPOINTS.updateService:ENDPOINTS.services,{method:"POST",body:JSON.stringify(body)});closeModal("serviceModal");await loadServices();renderServices();toast("✓")}catch(e){toast(e.message)}}


function filteredExpenses(){const from=$("expenseFrom")?.value||"",to=$("expenseTo")?.value||"",cat=$("expenseCategoryFilter")?.value||"";return expenses.filter(x=>(!from||x.date>=from)&&(!to||x.date<=to)&&(!cat||x.category===cat))}
window.editExpense=id=>{const x=expenses.find(e=>String(e.id)===String(id));if(!x)return;$("expenseEditId").value=x.id;$("expenseCategory").value=x.category||"Other";$("expenseAmount").value=x.amount||0;$("expenseDate").value=x.date||localISODate(new Date());$("expenseNotes").value=x.notes||"";$("expensePaymentMethod").value=x.paymentMethod||"Cash"}
window.deleteExpense=async id=>{const x=expenses.find(e=>String(e.id)===String(id));if(!x)return;const ok=await askConfirm({title:currentLanguage==="ar"?"حذف المصروف؟":"Delete expense?",text:`${x.category||""} — ${money(x.amount)}`,confirmText:currentLanguage==="ar"?"حذف":"Delete"});if(!ok)return;try{await apiAction(ENDPOINTS.expenses,"delete",{id});await loadExpenses();renderFinance();toast("✓")}catch(err){toast(err.message)}}
function resetExpenseForm(){$("expenseEditId").value="";$("expenseForm").reset();$("expenseDate").value=localISODate(new Date());$("expensePaymentMethod").value="Cash"}
function renderFinance(){const revenue=bookings.filter(x=>["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0),allExp=expenses.reduce((s,x)=>s+Number(x.amount||0),0),profit=revenue-allExp,cash=bookings.filter(x=>String(x.paymentStatus||x.paymentMethod||"").toLowerCase().includes("cash")&&["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0);$("financeRevenue").textContent=money(revenue);$("financeExpenses").textContent=money(allExp);$("financeProfit").textContent=money(profit);$("financeProfit").className=profit>=0?"profit-positive":"profit-negative";$("cashRevenue").textContent=money(cash);const rows=filteredExpenses().slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));$("expenseList").innerHTML=rows.map(x=>`<div class="kpi-row"><div><strong>${x.category}</strong><div class="small">${x.date} · ${x.paymentMethod||"Cash"}${x.notes?` · ${x.notes}`:""}</div></div><div><strong>${money(x.amount)}</strong> <button onclick="editExpense('${x.id}')">✏️</button> <button onclick="deleteExpense('${x.id}')">🗑️</button></div></div>`).join("")||`<div class="empty">—</div>`}
$("expenseDate").value=localISODate(new Date());
$("expenseForm").onsubmit=async e=>{e.preventDefault();const id=$("expenseEditId").value||`EXP-${Date.now()}`,obj={id,category:$("expenseCategory").value,amount:Number($("expenseAmount").value),paymentMethod:$("expensePaymentMethod").value,date:$("expenseDate").value,notes:$("expenseNotes").value.trim()};try{await apiAction(ENDPOINTS.expenses,$("expenseEditId").value?"update":"create",{expense:obj});await loadExpenses();resetExpenseForm();renderFinance();toast("✓")}catch(err){toast(err.message)}};
$("cancelExpenseEditBtn").onclick=resetExpenseForm;["expenseFrom","expenseTo","expenseCategoryFilter"].forEach(id=>$(id).addEventListener("change",renderFinance));

function renderInvoices(){$("invoiceSelect").innerHTML=bookings.map(x=>`<option value="${x.bookingId}">${x.bookingId} — ${x.customerName||""}</option>`).join("");renderInvoice()}
function selectedInvoice(){return bookings.find(x=>String(x.bookingId)===String($("invoiceSelect").value))}
function renderInvoice(){const x=selectedInvoice();$("invoicePreview").innerHTML=x?`<h2>${settings.companyName} Invoice</h2><p><strong>${t("bookingId")}:</strong> ${x.bookingId}</p><p><strong>${t("customer")}:</strong> ${x.customerName||"-"}</p><p><strong>${t("service")}:</strong> ${x.serviceName||"-"}</p><p><strong>${t("appointment")}:</strong> ${x.date||"-"} — ${x.time||"-"}</p><hr><h3>${money(x.priceKWD)}</h3>`:""}
window.openInvoice=id=>{document.querySelector('[data-panel="invoices"]').click();$("invoiceSelect").value=id;renderInvoice()}
$("invoiceSelect").onchange=renderInvoice;$("openInvoiceBtn").onclick=async()=>{const x=selectedInvoice();if(!x)return;try{const h=await request(ENDPOINTS.invoice,{method:"POST",body:JSON.stringify({bookingId:x.bookingId})},{admin:false,expect:"text"});const w=window.open("","_blank");w.document.write(h);w.document.close()}catch(e){toast(e.message)}};$("printInvoiceBtn").onclick=()=>{const x=selectedInvoice();if(!x)return;saveInvoicePdf(x)}

function pdfDoc(){return new window.jspdf.jsPDF({unit:"pt",format:"a4"})}
function saveInvoicePdf(x){const doc=pdfDoc();doc.setFontSize(18);doc.text(`${settings.companyName||"NovaClean"} Invoice`,40,45);doc.setFontSize(11);const rows=[[t("bookingId"),x.bookingId||"-"],[t("customer"),x.customerName||"-"],[t("service"),x.serviceName||"-"],[t("appointment"),`${x.date||"-"} ${x.time||"-"}`],[t("employee"),assignedEmployeeNames(x)||"-"],[t("status"),x.status||"-"],[t("price"),money(x.priceKWD)]];doc.autoTable({startY:65,body:rows,theme:"grid"});doc.save(`NovaClean-Invoice-${x.bookingId||"booking"}.pdf`)}
function saveFinancePdf(){const doc=pdfDoc(),rows=filteredExpenses().map(x=>[x.date,x.category,x.paymentMethod||"Cash",Number(x.amount||0).toFixed(3),x.notes||""]);doc.setFontSize(18);doc.text("NovaClean Finance Report",40,45);doc.autoTable({startY:65,head:[["Date","Category","Payment","Amount","Notes"]],body:rows});doc.save(`NovaClean-Finance-${localISODate(new Date())}.pdf`)}
function getPayrollRow(emp,month){let row=payroll.find(x=>String(x.employeeId)===String(emp.id)&&x.month===month);if(!row){row={employeeId:emp.id,month,bonus:0,deduction:0};payroll.push(row)}return row}
function savePayroll(){localStorage.setItem("novacleanPayroll",JSON.stringify(payroll))}
window.editPayroll=async(id,field)=>{const emp=employeeById(id),month=$("payrollMonth").value;if(!emp)return;const row=getPayrollRow(emp,month),label=field==="bonus"?(currentLanguage==="ar"?"البونص":"Bonus"):(currentLanguage==="ar"?"الخصم":"Deduction"),val=prompt(label,String(row[field]||0));if(val===null)return;row[field]=Math.max(0,Number(val||0));savePayroll();renderPayroll();try{await request(ENDPOINTS.payroll,{method:"POST",body:JSON.stringify({payroll:{employeeId:row.employeeId,month:row.month,bonus:row.bonus||0,deduction:row.deduction||0,paymentStatus:row.paymentStatus||"Pending",paymentDate:row.paymentDate||""}})})}catch(err){toast(err.message)}}
function renderPayroll(){if(!$("payrollRows"))return;const month=$("payrollMonth").value||localISODate(new Date()).slice(0,7);let gross=0,bonuses=0,deductions=0,net=0;$("payrollRows").innerHTML=employees.map(emp=>{const r=getPayrollRow(emp,month),base=Number(emp.baseSalary||0),bonus=Number(r.bonus||0),ded=Number(r.deduction||0),jobs=bookings.filter(b=>b.status==="Completed"&&String(b.date||"").startsWith(month)&&normalizeAssignedEmployees(b).some(a=>String(a.employeeId)===String(emp.id)||a.employeeName===emp.name)).length,rs=reviewStatsForEmployee(emp.id),n=base+bonus-ded;gross+=base;bonuses+=bonus;deductions+=ded;net+=n;return `<tr><td>${emp.name}</td><td>${money(base)}</td><td>${money(bonus)} <button onclick="editPayroll('${emp.id}','bonus')">✏️</button></td><td>${money(ded)} <button onclick="editPayroll('${emp.id}','deduction')">✏️</button></td><td>${jobs}</td><td>${rs.count?`⭐ ${rs.avg.toFixed(1)}`:"-"}</td><td><strong>${money(n)}</strong></td><td><button onclick="recordSalaryExpense('${emp.id}')">💾</button></td></tr>`}).join("")||`<tr><td colspan="8" class="empty">—</td></tr>`;$("payrollGross").textContent=money(gross);$("payrollBonuses").textContent=money(bonuses);$("payrollDeductions").textContent=money(deductions);$("payrollNet").textContent=money(net);savePayroll()}
window.recordSalaryExpense=async id=>{const emp=employeeById(id),month=$("payrollMonth").value,row=getPayrollRow(emp,month),amount=Number(emp.baseSalary||0)+Number(row.bonus||0)-Number(row.deduction||0),expenseDate=`${month}-01`,expenseNotes=`${emp.name} - ${month}`;if(expenses.some(x=>x.category==="Salary"&&x.date===expenseDate&&x.notes===expenseNotes)){toast(currentLanguage==="ar"?"تم تسجيل راتب هذا الشهر بالفعل":"Salary already recorded");return}const expenseObj={category:"Salary",amount,paymentMethod:"Bank Transfer",date:expenseDate,notes:expenseNotes};try{await apiAction(ENDPOINTS.expenses,"create",{expense:expenseObj});await loadExpenses();renderFinance();toast("✓")}catch(err){toast(err.message)}}
function savePayrollPdf(){const month=$("payrollMonth").value,doc=pdfDoc(),rows=employees.map(emp=>{const r=getPayrollRow(emp,month),base=Number(emp.baseSalary||0),n=base+Number(r.bonus||0)-Number(r.deduction||0);return [emp.name,base.toFixed(3),Number(r.bonus||0).toFixed(3),Number(r.deduction||0).toFixed(3),n.toFixed(3)]});doc.setFontSize(18);doc.text(`NovaClean Payroll ${month}`,40,45);doc.autoTable({startY:65,head:[["Employee","Base","Bonus","Deduction","Net"]],body:rows});doc.save(`NovaClean-Payroll-${month}.pdf`)}
function renderCalendar(){if(!$("calendarBoard"))return;const base=$("calendarDate").value||localISODate(new Date()),view=$("calendarView").value,emp=$("calendarEmployee").value,start=new Date(base+"T00:00:00"),dates=[];if(view==="week"){const day=start.getDay();start.setDate(start.getDate()-day);for(let i=0;i<7;i++){const d=new Date(start);d.setDate(start.getDate()+i);dates.push(localISODate(d))}}else dates.push(base);$("calendarEmployee").innerHTML=`<option value="">${t("allEmployees")}</option>`+employees.map(e=>`<option value="${e.id}" ${String(e.id)===String(emp)?"selected":""}>${e.name}</option>`).join("");$("calendarBoard").innerHTML=dates.map(date=>{const rows=bookings.filter(b=>b.date===date&&b.status!=="Cancelled"&&(!emp||normalizeAssignedEmployees(b).some(a=>String(a.employeeId)===String(emp))));return `<div class="card" style="box-shadow:none;margin:10px 0"><h3>${date}</h3>${rows.sort((a,b)=>String(a.time).localeCompare(String(b.time))).map(b=>`<div class="kpi-row"><strong>${b.time} · ${b.customerName||"-"} · ${b.serviceName||"-"}</strong><span>${assignedEmployeeNames(b)||"-"} · ${b.status}</span></div>`).join("")||`<div class="empty">—</div>`}</div>`}).join("")}
async function testServiceSync(){try{const r=await fetch("https://sennoh77.app.n8n.cloud/webhook/services?_="+Date.now());if(!r.ok)throw new Error(`HTTP ${r.status}`);const d=await r.json(),list=Array.isArray(d)?d:(d.services||d.data||d.rows||[]);toast(list.length?(currentLanguage==="ar"?`الموقع العام يرى ${list.length} خدمة ✓`:`Customer site sees ${list.length} services ✓`):(currentLanguage==="ar"?"Endpoint يعمل لكن لا توجد خدمات":"Endpoint works but returned no services"))}catch(e){toast((currentLanguage==="ar"?"مزامنة الخدمات غير جاهزة: ":"Service sync not ready: ")+e.message)}}

let reportPreset="today",customReportRange=null;

function localISODate(date){
  const y=date.getFullYear();
  const m=String(date.getMonth()+1).padStart(2,"0");
  const d=String(date.getDate()).padStart(2,"0");
  return `${y}-${m}-${d}`;
}

function reportRange(){
  const today=new Date();

  if(reportPreset==="today"){
    const d=localISODate(today);
    return [d,d];
  }

  if(reportPreset==="week"){
    const start=new Date(today);
    start.setDate(today.getDate()-today.getDay());
    const end=new Date(start);
    end.setDate(start.getDate()+6);
    return [localISODate(start),localISODate(end)];
  }

  if(reportPreset==="month"){
    const start=new Date(today.getFullYear(),today.getMonth(),1);
    const end=new Date(today.getFullYear(),today.getMonth()+1,0);
    return [localISODate(start),localISODate(end)];
  }

  if(reportPreset==="year"){
    const start=new Date(today.getFullYear(),0,1);
    const end=new Date(today.getFullYear(),11,31);
    return [localISODate(start),localISODate(end)];
  }

  return customReportRange||[localISODate(today),localISODate(today)];
}
function renderReports(){const[from,to]=reportRange(),rows=bookings.filter(x=>x.date>=from&&x.date<=to),valid=rows.filter(x=>x.status!=="Cancelled"),rev=rows.filter(x=>["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0),cancel=rows.filter(x=>x.status==="Cancelled").length;$("reportRevenue").textContent=money(rev);$("reportBookings").textContent=rows.length;$("reportCancelRate").textContent=rows.length?`${Math.round(cancel/rows.length*100)}%`:"0%";$("reportAverage").textContent=money(valid.length?rev/valid.length:0);const sc={},ec={};valid.forEach(x=>{sc[x.serviceName||"-"]=(sc[x.serviceName||"-"]||0)+1;normalizeAssignedEmployees(x).forEach(e=>{const n=e.employeeName||e.name||"-";ec[n]=(ec[n]||0)+1})});$("reportTopServices").innerHTML=Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,c])=>`<div class="kpi-row"><strong>${n}</strong><span>${c}</span></div>`).join("")||`<div class="empty">—</div>`;$("reportTopEmployees").innerHTML=Object.entries(ec).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,c])=>`<div class="kpi-row"><strong>${n}</strong><span>${c}</span></div>`).join("")||`<div class="empty">—</div>`}
document.querySelectorAll("#reportPresetTabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll("#reportPresetTabs button").forEach(x=>x.classList.remove("active"));b.classList.add("active");reportPreset=b.dataset.preset;$("customReportDates").style.display=reportPreset==="custom"?"flex":"none";renderReports()});$("applyCustomReport").onclick=()=>{customReportRange=[$("reportFrom").value||"0000-01-01",$("reportTo").value||"9999-12-31"];renderReports()}
function exportRows(rows,name){const headers=["bookingId","customerName","phone","email","serviceName","date","time","priceKWD","status","assignedEmployee"];const csv=[headers.join(","),...rows.map(r=>headers.map(h=>`"${String(r[h]??"").replace(/"/g,'""')}"`).join(","))].join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
$("exportBookingsBtn").onclick=()=>exportRows(getFilteredBookings(),`novaclean-bookings.csv`);$("exportReportBtn").onclick=()=>{const[from,to]=reportRange();exportRows(bookings.filter(x=>x.date>=from&&x.date<=to),`novaclean-report-${from}-${to}.csv`)};

function exportReportPdf(){const [from,to]=reportRange(),rows=bookings.filter(x=>x.date>=from&&x.date<=to),doc=pdfDoc(),revenue=rows.filter(x=>["Confirmed","Completed"].includes(x.status)).reduce((s,x)=>s+Number(x.priceKWD||0),0);doc.setFontSize(18);doc.text(`NovaClean Report ${from} - ${to}`,40,45);doc.setFontSize(11);doc.text(`Revenue: ${Number(revenue).toFixed(3)} ${settings.currency||"KWD"} | Bookings: ${rows.length}`,40,63);doc.autoTable({startY:78,head:[["Booking","Customer","Service","Date","Status","Employees","Price"]],body:rows.map(x=>[x.bookingId||"",x.customerName||"",x.serviceName||"",`${x.date||""} ${x.time||""}`,x.status||"",assignedEmployeeNames(x)||"-",Number(x.priceKWD||0).toFixed(3)])});doc.save(`NovaClean-Report-${from}-${to}.pdf`)}
$("exportReportPdfBtn").onclick=exportReportPdf;


function renderSettings(){$("settingCompanyName").value=settings.companyName||"NovaClean";$("settingCurrency").value=settings.currency||"KWD";$("settingPhone").value=settings.phone||"";$("settingEmail").value=settings.email||"";$("settingAddress").value=settings.address||"";$("settingCustomerSiteUrl").value=settings.customerSiteUrl||"";$("settingFrom").value=settings.workingFrom||"09:00";$("settingTo").value=settings.workingTo||"17:00";$("settingLanguage").value=settings.defaultLanguage||"ar";$("brandName").textContent=settings.companyName||"NovaClean"}
$("settingsForm").onsubmit=async e=>{e.preventDefault();const next={companyName:$("settingCompanyName").value.trim()||"NovaClean",currency:$("settingCurrency").value.trim()||"KWD",phone:$("settingPhone").value.trim(),email:$("settingEmail").value.trim(),address:$("settingAddress").value.trim(),customerSiteUrl:$("settingCustomerSiteUrl").value.trim(),workingFrom:$("settingFrom").value,workingTo:$("settingTo").value,defaultLanguage:$("settingLanguage").value};try{await apiAction(ENDPOINTS.settings,"upsert",{settings:next});settings=next;refreshWorkingTimes();renderAll();toast("✓")}catch(err){toast(err.message)}}

function openModal(id){$(id).classList.add("show")}function closeModal(id){$(id).classList.remove("show");if(id==="serviceModal"){uploadedServiceImageData="";$("serviceForm").reset();setPreview("")}}
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));document.querySelectorAll(".modal-backdrop").forEach(m=>m.onclick=e=>{if(e.target===m)closeModal(m.id)});document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal-backdrop.show").forEach(m=>closeModal(m.id))})

function applyLanguage(lang){currentLanguage=lang;localStorage.setItem("novacleanAdminLanguage",lang);document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("languageToggle").textContent=lang==="ar"?"EN":"AR";document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));document.querySelectorAll("[data-i18n-placeholder]").forEach(e=>e.placeholder=t(e.dataset.i18nPlaceholder));renderAll()}
function renderAll(){renderAnalytics();renderBookings();renderSchedule();renderEmployees();renderServices();renderFinance();renderInvoices();renderReports();renderSettings();renderCalendar();renderPayroll()}
document.querySelectorAll(".nav button").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".nav button").forEach(x=>x.classList.remove("active"));document.querySelectorAll(".panel").forEach(x=>x.classList.remove("active"));btn.classList.add("active");$(`${btn.dataset.panel}Panel`).classList.add("active");$("pageTitle").textContent=btn.textContent.trim();if(btn.dataset.panel==="bookings")loadSchedule().then(renderSchedule).catch(()=>{});if((btn.dataset.panel==="employees"||btn.dataset.panel==="reports")&&!reviews.length)loadReviews().then(()=>{renderEmployees();renderReports()})});

function setBookingPreset(preset){
  const today=new Date();
  $("dateFrom").value="";
  $("dateTo").value="";

  if(preset==="today"){
    const d=localISODate(today);
    $("dateFrom").value=d;
    $("dateTo").value=d;
  }
  else if(preset==="tomorrow"){
    const tomorrow=new Date(today);
    tomorrow.setDate(tomorrow.getDate()+1);
    $("dateFrom").value=localISODate(tomorrow);
    $("dateTo").value=localISODate(tomorrow);
  }
  else if(preset==="week"){
    const start=new Date(today);
    start.setDate(today.getDate()-today.getDay());
    const end=new Date(start);
    end.setDate(start.getDate()+6);
    $("dateFrom").value=localISODate(start);
    $("dateTo").value=localISODate(end);
  }
  else if(preset==="month"){
    const start=new Date(today.getFullYear(),today.getMonth(),1);
    const end=new Date(today.getFullYear(),today.getMonth()+1,0);
    $("dateFrom").value=localISODate(start);
    $("dateTo").value=localISODate(end);
  }
  else if(preset==="year"){
    const start=new Date(today.getFullYear(),0,1);
    const end=new Date(today.getFullYear(),11,31);
    $("dateFrom").value=localISODate(start);
    $("dateTo").value=localISODate(end);
  }
  else if(preset==="all"){
    $("dateFrom").value="";
    $("dateTo").value="";
  }

  document.querySelectorAll("#bookingPresetTabs button").forEach(
    b=>b.classList.toggle("active",b.dataset.bookingPreset===preset)
  );
  renderBookings();
}
document.querySelectorAll("#bookingPresetTabs button").forEach(b=>b.onclick=()=>setBookingPreset(b.dataset.bookingPreset));

["bookingSearch","statusFilter","serviceFilter","employeeFilter","dateFrom","dateTo","sortFilter"].forEach(id=>$(id).addEventListener(id==="bookingSearch"?"input":"change",renderBookings));
$("scheduleDate").value=localISODate(new Date());$("scheduleDate").onchange=()=>loadSchedule().then(renderSchedule);
$("languageToggle").onclick=()=>applyLanguage(currentLanguage==="ar"?"en":"ar");$("themeToggle").onclick=()=>{document.body.classList.toggle("dark");localStorage.setItem("novacleanAdminDark",document.body.classList.contains("dark")?"1":"0")};if(localStorage.getItem("novacleanAdminDark")==="1")document.body.classList.add("dark");
$("logoutBtn").onclick=()=>{sessionStorage.removeItem("novacleanAdminSessionKey");localStorage.removeItem("novacleanAdminSessionKey");window.location.href="login.html"};
$("refreshBtn").onclick=async()=>{const b=$("refreshBtn"),old=b.textContent;b.disabled=true;b.innerHTML='<span class="loading-spin"></span>';try{await loadAll();toast("✓")}catch(e){toast(e.message)}finally{b.disabled=false;b.textContent=old}};

$("calendarDate").value=localISODate(new Date());$("calendarView").onchange=renderCalendar;$("calendarDate").onchange=renderCalendar;$("calendarEmployee").onchange=renderCalendar;$("payrollMonth").value=localISODate(new Date()).slice(0,7);$("payrollMonth").onchange=renderPayroll;$("exportPayrollPdfBtn").onclick=savePayrollPdf;$("exportFinancePdfBtn").onclick=saveFinancePdf;$("testServiceSyncBtn").onclick=testServiceSync;
applyLanguage(currentLanguage);
loadAll().catch(e=>toast(e.message));
// IMPORTANT: no auto-refresh. Data refresh happens only when the user clicks Refresh.
