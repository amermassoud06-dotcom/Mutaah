"use client";
import { useState } from "react";
import { isValidOpportunityCover, placeholderOpportunityCover } from "@/lib/opportunity-cover";

const captions = {
  ar:["صورة توضيحية من متاح","مصدر الصورة"],
  en:["Illustrative image by MUTAAH","Image credit"],
  fr:["Illustration de MUTAAH","Crédit image"],
};
export default function OpportunityCoverMedia({ imageUrl, imageAlt, imageCredit, imageMode, type, detail, locale }) {
  const [failed, setFailed] = useState(null);
  const original = isValidOpportunityCover(imageUrl) ? imageUrl.trim() : null;
  const fallback = !original || failed === original;
  const [illustration, credit] = captions[locale] || captions.ar;
  return <div className={detail?"opportunity-detail-media":undefined}>
    <div className={`${detail?"opportunity-detail-cover":"opportunity-cover"} editorial-cover-frame`} data-cover-style={fallback?"editorial":imageMode}>
      <img src={fallback?placeholderOpportunityCover(type):original}
        alt={fallback?"":imageAlt || ""} width={1040} height={560} loading={detail?undefined:"lazy"} referrerPolicy="no-referrer"
        onError={fallback?undefined:()=>setFailed(original)} />
    </div>
    {fallback || (detail && imageCredit) ? <small className="image-credit">{fallback?illustration:`${credit}: ${imageCredit}`}</small> : null}
  </div>;
}
