import {routes} from './converter-routes.mjs';
import {formats,notes} from '../data/content.mjs';
import {routeGuides} from '../data/route-guides.mjs';

export const formatReferences=Object.freeze({
 kml:'https://gdal.org/en/stable/drivers/vector/kml.html',
 kmz:'https://gdal.org/en/stable/drivers/vector/libkml.html',
 shp:'https://gdal.org/en/stable/drivers/vector/shapefile.html',
 geojson:'https://gdal.org/en/stable/drivers/vector/geojson.html',
 gpx:'https://gdal.org/en/stable/drivers/vector/gpx.html',
 csv:'https://gdal.org/en/stable/drivers/vector/csv.html'
});
export const homeTitle='Free Online GIS Converter | KML, KMZ, SHP, GeoJSON, GPX, CSV';
export const homeDescription='Convert GIS vector files locally in your browser: 19 KML, KMZ, Shapefile, GeoJSON, GPX and CSV routes. Free, no account or file uploads to a conversion server.';
export const routeLabel=(from,to)=>formats[from].name+' to '+formats[to].name;
export const searchLabel=code=>code==='shp'?'SHP (Shapefile)':formats[code].name;
export const routeTitle=(from,to)=>searchLabel(from)+' to '+searchLabel(to)+' Converter – Free Online';
export const routeDescription=slug=>notes[slug].context+' Free browser-local conversion with GDAL; review the downloaded result.';
export const routeAnswer=(from,to)=>'Choose '+formats[from].name+' input, convert it locally in your browser, then download '+formats[to].name+' output. No account or file upload to a conversion server is required.';
export const homeFacts=[
 ['What is GIS Converter?','GIS Converter is a free browser-based vector file converter for 19 supported routes between KML, KMZ, SHP (Shapefile), GeoJSON, GPX and CSV. It uses GDAL WebAssembly for local file processing.'],
 ['Are my GIS files uploaded?','Conversion runs in a dedicated Web Worker in your browser. The input files are not uploaded to a conversion server. No account is required.'],
 ['What are the limits?','Convert a single file or a mini-batch of up to three files of the same format, with a 15 MiB per-file and 30 MiB combined input limit in normal mode. Memory-saving mode has a lower combined input limit of 12 MiB. Check format-specific requirements before converting.'],
 ['Is every GIS format conversion lossless?','No. Geometry families, coordinate systems, attribute types, styles and metadata can differ across formats. Review the quality report and inspect the downloaded data in compatible GIS software.']
];
export function buildSchema(seo,slug=null){
 if(!seo.indexable)return null;
 const root=seo.canonical('/'),website=root+'#website';
 const site={'@type':'WebSite','@id':website,name:'GIS Converter',url:root,inLanguage:'en'};
 if(!slug)return {'@context':'https://schema.org','@graph':[site,{'@type':'CollectionPage','@id':root+'#page',url:root,name:homeTitle,description:homeDescription,isPartOf:{'@id':website},inLanguage:'en',mainEntity:{'@type':'ItemList',numberOfItems:routes.length,itemListElement:routes.map(([s,f,t],i)=>({'@type':'ListItem',position:i+1,name:routeLabel(f,t)+' converter',url:seo.canonical('/converter/'+s+'/')}))}}]};
 const entry=routes.find(([s])=>s===slug);
 if(!entry)throw Error('Unknown converter route '+slug);
 const [,from,to]=entry,url=seo.canonical('/converter/'+slug+'/'),name=routeLabel(from,to)+' converter';
 return {'@context':'https://schema.org','@graph':[site,
 {'@type':'WebPage','@id':url+'#page',url,name:routeTitle(from,to),description:routeDescription(slug),inLanguage:'en',isPartOf:{'@id':website},mainEntity:{'@id':url+'#app'},breadcrumb:{'@id':url+'#breadcrumb'}},
 {'@type':'WebApplication','@id':url+'#app',name,url,description:routeDescription(slug),applicationCategory:'UtilitiesApplication',operatingSystem:'Modern web browser',browserRequirements:'JavaScript and WebAssembly',isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'USD'}},
 {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'All converters',item:root},{'@type':'ListItem',position:2,name:routeLabel(from,to),item:url}]}
 ]};
}
export const serializeSchema=value=>JSON.stringify(value).replace(/</g,'\\u003c');
export function buildLlmsTxt(seo){
 if(!seo.indexable)throw Error('llms.txt requires approved production origin');
 return ['# GIS Converter','','> '+homeFacts[0][1],'',homeFacts[1][1],homeFacts[2][1],homeFacts[3][1],'','## Conversion tools','',...routes.map(([slug,from,to])=>'- ['+routeLabel(from,to)+' converter]('+seo.canonical('/converter/'+slug+'/')+'): '+notes[slug].context+' '+routeGuides[slug].output),'','## Format documentation (external references)','',...Object.entries(formatReferences).map(([code,url])=>'- ['+formats[code].name+' format documentation]('+url+')'),''].join('\n');
}
