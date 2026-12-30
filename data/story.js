// Structured source data: nothing in this file renders UI.
export const categories = {
  aid: {label:'სმენის აპარატები', color:'#ac57dc'},
  access: {label:'ხელმისაწვდომობა', color:'#f19c72'},
  science: {label:'ელექტრონიკა', color:'#58c4bd'},
  implant: {label:'კოხლეარული იმპლანტები', color:'#6b78cf'}
};
export const sources = {
  demant: {name:'Demant — Our history', url:'https://www.demant.com/about/our-history'},
  ieee: {name:'IEEE-USA — Bell Labs and the transistor', url:'https://insight.ieeeusa.org/articles/your-engineering-heritage-bell-labs-and-the-transistor/'},
  ent: {name:'ENTtoday — History of the Cochlear Implant', url:'https://www.enttoday.org/article/history-of-the-cochlear-implant/'},
  medel: {name:'MED-EL — Our history', url:'https://www.medel.com/about-medel/our-history'},
  eye: {name:'Royal Victorian Eye and Ear Hospital — Cochlear Implant History', url:'https://eyeandear.org.au/patients-visitors/essential-patient-and-visitor-information/coming-for-a-specialist-appointment/specialist-clinics/cochlear-implant/history/'}
};
export const locations = [
  {id:'odense', name:'ოდენსე', country:'დანია', lat:55.4038,lng:10.4024},
  {id:'copenhagen', name:'კოპენჰაგენი', country:'დანია', lat:55.6761,lng:12.5683},
  {id:'murray', name:'მარი ჰილი', country:'აშშ', lat:40.6854,lng:-74.4013},
  {id:'paris', name:'პარიზი', country:'საფრანგეთი', lat:48.8566,lng:2.3522},
  {id:'la', name:'ლოს-ანჯელესი', country:'აშშ', lat:34.0522,lng:-118.2437},
  {id:'sf', name:'სან-ფრანცისკო', country:'აშშ', lat:37.7749,lng:-122.4194},
  {id:'vienna', name:'ვენა', country:'ავსტრია', lat:48.2082,lng:16.3738},
  {id:'melbourne', name:'მელბურნი', country:'ავსტრალია', lat:-37.8136,lng:144.9631}
];
export const media = [
  {id:'portrait',cell:0,label:'თანამედროვე სმენის აპარატის მქონე ადამიანი',alt:'იისფერ განათებაში ახალგაზრდა ადამიანის პროფილი და სმენის აპარატი'},
  {id:'antique',cell:1,label:'ელექტრული სმენის მოწყობილობების ადრეული ეპოქა',alt:'ძველი აკუსტიკური მოწყობილობისა და ნახშირბადის მიკროფონის ილუსტრაციული ფოტო'},
  {id:'electronics',cell:2,label:'ელექტრონიკის მინიატურიზაცია',alt:'ვაკუუმური მილები და ტრანზისტორები სამუშაო მაგიდაზე'},
  {id:'lab',cell:3,label:'კვლევა და ექსპერიმენტი',alt:'მეოცე საუკუნის შუა პერიოდის ლაბორატორიის ილუსტრაციული ფოტო'},
  {id:'implant',cell:4,label:'კოხლეარული იმპლანტის გარეგანი კომპონენტები',alt:'თანამედროვე ზოგადი იმპლანტის გარეგანი პროცესორი და ხვია'},
  {id:'digital',cell:5,label:'მცირე ზომის ციფრული მოწყობილობები',alt:'თანამედროვე სმენის აპარატი სმარტფონის ფონზე'}
];
// 17 individually sourced records. Locations are representative city centers,
// not exact buildings. Media are illustrative, not archival photographs.
export const events = [
{id:'e1904',year:1904,location:'odense',category:'aid',image:'antique',source:'demant',title:'სმენის აპარატის პირველი გაყიდვა ოდენსეში',description:'ჰანს დემანტმა მეუღლისთვის სმენის მოწყობილობა შეიძინა და ამერიკულ მწარმოებელთან თანამშრომლობა დაიწყო. მისი პირველი გაყიდვა ოდენსეში დანიაში სმენის ტექნოლოგიების გავრცელების ერთ-ერთი მნიშვნელოვანი ეტაპი გახდა.'},
{id:'e1907',year:1907,location:'copenhagen',category:'access',image:'antique',source:'demant',title:'ხმის გაზიარება საზოგადოებრივ სივრცეში',description:'ჰანს დემანტი კოპენჰაგენში გადავიდა და ეკლესიისთვის Acousticon-ის სისტემა გაყიდა. რამდენიმე მსმენელს შეეძლო საერთო სისტემით გაძლიერებული ხმის მოსმენა.'},
{id:'e1923',year:1923,location:'copenhagen',category:'aid',image:'antique',source:'demant',title:'სმენის მოწყობილობების ლიცენზირებული წარმოება',description:'უილიამ დემანტმა კოპენჰაგენში ადგილობრივი ლიცენზირებული წარმოება დაიწყო და Acousticus-ის სახელწოდება სავაჭრო ნიშნად დაარეგისტრირა.'},
{id:'e1938',year:1938,location:'copenhagen',category:'access',image:'antique',source:'demant',title:'ხელმისაწვდომი კინოდარბაზი',description:'კოპენჰაგენის Palladium-ის კინოთეატრში Acousticon Seatphone-ის სისტემით აღჭურვილი ადგილები მოეწყო, რათა სმენის დაქვეითების მქონე მაყურებელს ფილმის საუნდტრეკზე წვდომა ჰქონოდა.'},
{id:'e1946',year:1946,location:'copenhagen',category:'aid',image:'lab',source:'demant',title:'Oticon Corporation-ის ჩამოყალიბება',description:'დანიელმა უილიამ დემანტმა და ამერიკელმა ჩარლზ ლემანმა კოპენჰაგენში ამერიკულ-დანიური კომპანია ჩამოაყალიბეს. თანამშრომლობამ სმენის მოწყობილობების წარმოების განვითარებას შეუწყო ხელი.'},
{id:'e1947',year:1947,location:'murray',category:'science',image:'electronics',source:'ieee',title:'ტრანზისტორის დემონსტრირება',description:'Bell Labs-ში ჯონ ბარდინმა და უოლტერ ბრატეინმა მყარსხეულოვანი გამაძლიერებელი აჩვენეს. ტრანზისტორული ტექნოლოგია შემდგომ სმენის აპარატების დაპატარავებისა და ელექტრონული ეფექტიანობის განვითარებას დაეხმარა.'},
{id:'e1957',year:1957,location:'paris',category:'implant',image:'lab',source:'ent',title:'ელექტრული სტიმულაციის პიონერული ცდა',description:'პარიზში ანდრე დიურნოსა და შარლ ეირიესის ექსპერიმენტმა ელექტრული სტიმულაციით ხმის აღქმის შესაძლებლობა აჩვენა. ეს კოხლეარული იმპლანტების კვლევის ისტორიული ეტაპი იყო.'},
{id:'e1961',year:1961,location:'la',category:'implant',image:'lab',source:'ent',title:'ერთელექტროდიანი იმპლანტის კვლევა',description:'1960–1961 წლებში ლოს-ანჯელესში უილიამ ჰაუსისა და კოლეგების გუნდმა ელექტროდზე დაფუძნებული სმენის პროთეზის კვლევა განავითარა. ქრონოლოგიაში ამ პერიოდის ბოლო წელია გამოყენებული.'},
{id:'e1971',year:1971,location:'sf',category:'implant',image:'lab',source:'ent',title:'ორელექტროდიანი სისტემების კვლევა',description:'1970–1971 წლებში სან-ფრანცისკოში რობერტ მაიკელსონისა და კოლეგების ჯგუფმა იმპლანტის სისტემების რამდენიმე ვარიანტი გამოსცადა. ჩანაწერში კვლევის პერიოდის ბოლო წელია გამოყენებული.'},
{id:'e1972',year:1972,location:'la',category:'implant',image:'implant',source:'ent',title:'ტარებადი კოხლეარული იმპლანტის სისტემა',description:'უილიამ ჰაუსის გუნდმა შექმნა ტარებადი სისტემა, რომელიც კოხლეარული იმპლანტის პრაქტიკული გამოყენებისკენ კიდევ ერთი ნაბიჯი იყო.'},
{id:'e1975',year:1975,location:'vienna',category:'implant',image:'lab',source:'medel',title:'მრავალარხიანი იმპლანტის კვლევის დასაწყისი',description:'ინგებორგ და ერვინ ჰოხმაირებმა ვენის ტექნიკურ უნივერსიტეტში კოხლეარული იმპლანტების განვითარებაზე მუშაობა დაიწყეს.'},
{id:'e1977',year:1977,location:'vienna',category:'implant',image:'implant',source:'medel',title:'მიკროელექტრონული მრავალარხიანი იმპლანტი',description:'ვენაში კურტ ბურიანმა ჰოხმაირების მიერ შექმნილი მრავალარხიანი მიკროელექტრონული კოხლეარული იმპლანტი პაციენტს ჩაუნერგა.'},
{id:'e1978',year:1978,location:'melbourne',category:'implant',image:'implant',source:'eye',title:'მრავალარხიანი იმპლანტი ავსტრალიაში',description:'მელბურნში მრავალარხიანი კოხლეარული იმპლანტით ზრდასრულ პაციენტში ხმის შეგრძნება მიიღეს. ეს გრემ კლარკისა და ავსტრალიელი მკვლევრების მუშაობის მნიშვნელოვანი ეტაპი იყო.'},
{id:'e1980',year:1980,location:'vienna',category:'implant',image:'implant',source:'medel',title:'მეტყველების გაგების გაუმჯობესება',description:'ვენის კვლევით გუნდში პორტატული მეტყველების პროცესორის მოდიფიკაციის შემდეგ იმპლანტის მომხმარებელმა წინასწარ შეუზღუდავი მეტყველების გაგება ტუჩების კითხვის გარეშე შეძლო.'},
{id:'e1996',year:1996,location:'copenhagen',category:'aid',image:'digital',source:'demant',title:'სრულად ციფრული DigiFocus',description:'Oticon-მა DigiFocus წარადგინა. ციფრული დამუშავება მოწყობილობას ხმის ავტომატური რეგულირების ახალ შესაძლებლობებს აძლევდა.'},
{id:'e2007',year:2007,location:'copenhagen',category:'aid',image:'digital',source:'demant',title:'უსადენო კომუნიკაცია ორ აპარატს შორის',description:'Oticon-ის Epoq-ის ახალ სერიაში უსადენო ბინაურალური კომუნიკაცია გამოიყენეს, რათა მარცხენა და მარჯვენა მოწყობილობას შორის ინფორმაცია გაცვლილიყო.'},
{id:'e2021',year:2021,location:'copenhagen',category:'aid',image:'portrait',source:'demant',title:'ღრმა ნეირონული ქსელი სმენის აპარატში',description:'Oticon More-ის სმენის აპარატი ჩაშენებული ღრმა ნეირონული ქსელით გამოჩნდა. ეს მაგალითი აჩვენებს, როგორ გადავიდა ტექნოლოგია უბრალო გაძლიერებიდან უფრო რთულ ციფრულ დამუშავებამდე.'}
];
export const eventById = Object.fromEntries(events.map(e=>[e.id,e]));
export const locationById = Object.fromEntries(locations.map(l=>[l.id,l]));
export const mediaById = Object.fromEntries(media.map(m=>[m.id,m]));
