'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronRight, ChevronLeft, ChevronDown, X, Type, ImagePlus, Palette,
  ShoppingCart, FileText, Settings2, Check, Truck, Star, Trash2, Images,
} from 'lucide-react';
import type { CategoryProduct, ProductCustomization, ProductColor } from '@/types/category-page';
import FavouriteButton from '@/components/favourites/FavouriteButton';
import type { FavouriteItem } from '@/components/favourites/FavouritesContext';
import { useCart } from '@/components/cart/CartContext';
import { useCartEdit } from '@/components/cart/useCartEdit';
import { submitCartItem } from '@/lib/addToCartFlow';
import DesignEditor from '@/components/design-editor/DesignEditor';

interface Props {
  product: CategoryProduct;
  categorySlug: string;
  categoryLabel: string;
}

// Safe fallback for any product missing its own customization JSON.
// Deliberately has no allowText/allowLogoUpload — those must be opted into
// explicitly per product so "Personalize Your Card" never leaks onto
// unrelated product types.
const DEFAULT_CUSTOMIZATION: ProductCustomization = {
  enabled: true,
  quantities: [10, 25, 50],
  allowImageUpload: true,
};

const BG_SWATCHES = ['#FFFFFF', '#0F172A', '#2563EB', '#DB2777', '#059669', '#D97706'];

const OPTION_INFO: Record<string, { description: string; bestFor: string; feel: string }> = {
  'Matte': { description: 'A non-reflective, smooth surface that softens colour and cuts glare.', bestFor: 'Everyday professional use', feel: 'Soft, understated' },
  'Gloss': { description: 'A high-shine finish that makes colours and photography pop.', bestFor: 'Vibrant, colour-heavy designs', feel: 'Bright, energetic' },
  'Standard Glossy': { description: 'Our everyday glossy stock — bright, durable, and budget-friendly.', bestFor: 'High-volume everyday cards', feel: 'Crisp, clean' },
  'Standard Matte': { description: 'A smooth matte base with reliable everyday durability.', bestFor: 'Text-heavy, minimal designs', feel: 'Calm, professional' },
  'Premium Glossy Laminated': { description: 'A laminated glossy layer adds shine and extra card stiffness.', bestFor: 'Retail and hospitality brands', feel: 'Premium, glossy' },
  'Premium Matte Laminated': { description: 'A laminated matte layer resists fingerprints and wear.', bestFor: 'Consultants and creatives', feel: 'Refined, tactile' },
  'Single-Side Gloss': { description: 'Glossy lamination on the front face only.', bestFor: 'Designs that print on one side', feel: 'Balanced shine' },
  'Double-Side Gloss': { description: 'Glossy lamination across both faces of the card.', bestFor: 'Front-and-back branded designs', feel: 'Uniform shine' },
  'Gold Foil': { description: 'Metallic gold foil stamped onto your logo or text.', bestFor: 'Luxury and premium brands', feel: 'Warm, luxurious' },
  'Silver Foil': { description: 'Metallic silver foil stamped onto your logo or text.', bestFor: 'Modern, minimal brands', feel: 'Cool, sleek' },
  'Rose Gold Foil': { description: 'A warm rose-gold metallic foil accent.', bestFor: 'Boutique and lifestyle brands', feel: 'Elegant, contemporary' },
  'Black Ink': { description: 'Classic black thermography ink with a raised, tactile texture.', bestFor: 'Traditional, formal brands', feel: 'Bold, tactile' },
  'Gold Ink': { description: 'Warm gold thermography ink with a raised, tactile texture.', bestFor: 'Premium, celebratory brands', feel: 'Rich, tactile' },
  'Black Base': { description: 'A black soft-touch base card with a velvety texture.', bestFor: 'Bold, high-contrast branding', feel: 'Velvety, dramatic' },
  'White Base': { description: 'A white soft-touch base card with a velvety texture.', bestFor: 'Clean, minimal branding', feel: 'Velvety, crisp' },
  'Navy Base': { description: 'A deep navy soft-touch base card.', bestFor: 'Corporate and finance brands', feel: 'Velvety, deep' },
  'Natural Beige': { description: 'Natural leaf-fibre paper in a warm beige tone.', bestFor: 'Eco-conscious brands', feel: 'Organic, warm' },
  'Earthy Brown': { description: 'Natural leaf-fibre paper in an earthy brown tone.', bestFor: 'Sustainable, artisanal brands', feel: 'Organic, rustic' },
  'PVC Plastic': { description: 'A durable plastic card body that houses the embedded chip.', bestFor: 'Everyday tap-to-share use', feel: 'Sturdy, flexible' },
  'Metal': { description: 'A premium metal card body with a substantial, weighty feel.', bestFor: 'High-end networking', feel: 'Heavy, premium' },
  'Corporate': { description: 'Clean, structured layouts suited to formal industries.', bestFor: 'Finance, legal, consulting', feel: 'Structured, formal' },
  'Creative': { description: 'Bold colours and expressive layouts.', bestFor: 'Design, media, agencies', feel: 'Bold, expressive' },
  'Minimal': { description: 'Generous white space and understated typography.', bestFor: 'Modern, minimalist brands', feel: 'Quiet, refined' },
  'Standard Turnaround': { description: 'Produced in our regular 3–5 day production queue.', bestFor: 'Planned orders', feel: 'Reliable, economical' },
  'Express Turnaround': { description: 'Produced ahead of the regular queue for faster delivery.', bestFor: 'Time-sensitive orders', feel: 'Fast-tracked' },
  'QR Front': { description: 'The QR code prints on the front face alongside your details.', bestFor: 'QR-first designs', feel: 'Direct, functional' },
  'QR Back': { description: 'The QR code prints on the reverse, keeping the front clean.', bestFor: 'Minimal front-face designs', feel: 'Clean front, functional back' },
  'Standard Corners': { description: 'The classic 90-degree square-cut corner.', bestFor: 'Traditional card formats', feel: 'Sharp, classic' },
  'Rounded Corners': { description: 'A gentle 3mm curved corner cut.', bestFor: 'Contemporary, creative brands', feel: 'Soft, modern' },
  'Logo Only UV': { description: 'Glossy raised UV coating applied only over your logo.', bestFor: 'Logo-forward designs', feel: 'Subtle highlight' },
  'Full Design UV': { description: 'Glossy raised UV coating applied across the full design.', bestFor: 'Photo or full-bleed designs', feel: 'Bold, tactile shine' },
  '300 GSM Matte': { description: 'A lighter matte stock at 300 GSM.', bestFor: 'Everyday cost-conscious orders', feel: 'Light, smooth' },
  '350 GSM Matte': { description: 'A thicker matte stock at 350 GSM for extra rigidity.', bestFor: 'A firmer, premium hand-feel', feel: 'Sturdy, smooth' },

  // Signs & Marketing
  'Bi-Fold': { description: 'A single fold down the middle, creating two panels per side.', bestFor: 'Simple, focused layouts', feel: 'Clean, direct' },
  'Tri-Fold': { description: 'Two folds creating three panels per side.', bestFor: 'Step-by-step or catalogue content', feel: 'Structured, informative' },
  'Gate Fold': { description: 'Two outer panels fold inward to reveal a centre spread.', bestFor: 'Dramatic reveals and premium brochures', feel: 'Elevated, ceremonial' },
  'PVC Flex': { description: 'A flexible, weatherproof vinyl sheet ideal for hoardings and banners.', bestFor: 'Outdoor advertising', feel: 'Durable, weatherproof' },
  'Fabric': { description: 'A lightweight woven material with a matte, premium look.', bestFor: 'Indoor stage and event backdrops', feel: 'Soft, premium' },
  'Foam Board': { description: 'A lightweight rigid board ideal for indoor displays.', bestFor: 'Indoor signage and standees', feel: 'Light, rigid' },
  'Corrugated Plastic': { description: 'A ribbed, weather-resistant plastic sheet built for outdoor use.', bestFor: 'Yard signs and outdoor standees', feel: 'Tough, weatherproof' },
  'Acrylic': { description: 'A glass-like rigid sheet with a premium, polished finish.', bestFor: 'Office and reception signage', feel: 'Sleek, premium' },
  'Eyelets': { description: 'Metal grommets punched along the edges for tying or hanging.', bestFor: 'Outdoor hoardings and fences', feel: 'Practical, secure' },
  'Adhesive': { description: 'A self-adhesive backing for quick, tool-free mounting.', bestFor: 'Flat wall or window surfaces', feel: 'Fast, seamless' },
  'Wall Mounted': { description: 'Fixed to the wall using standoffs or brackets.', bestFor: 'Permanent indoor signage', feel: 'Solid, permanent' },
  'Stand Mounted': { description: 'Fixed to a freestanding base for desks or counters.', bestFor: 'Movable counter displays', feel: 'Flexible, freestanding' },
  'Hanging': { description: 'Suspended using wire or cord from an overhead point.', bestFor: 'Ceiling and window displays', feel: 'Airy, elevated' },
  'H-Stake': { description: 'A standard H-shaped wire stake that pushes into soil or grass.', bestFor: 'Lawns and garden beds', feel: 'Simple, standard' },
  'Metal Stake': { description: 'A heavier-duty metal stake for firmer ground.', bestFor: 'Long-term or high-traffic placements', feel: 'Sturdy, long-lasting' },
  'Retractable': { description: 'A roll-up mechanism that extends and retracts in seconds.', bestFor: 'Frequent setup and teardown', feel: 'Fast, convenient' },
  'Premium': { description: 'A sturdier aluminium base with smoother retraction.', bestFor: 'Frequent professional use', feel: 'Solid, refined' },
  'Standard': { description: 'Our everyday stand, built for occasional use.', bestFor: 'Budget-friendly setups', feel: 'Reliable, simple' },
  'Ground Spike': { description: 'A pointed stake that anchors directly into soil or grass.', bestFor: 'Lawns and outdoor grounds', feel: 'Secure, grounded' },
  'Cross Base': { description: 'A flat cross-shaped base for indoor or paved surfaces.', bestFor: 'Pavement and indoor floors', feel: 'Stable, versatile' },
  'Water Base': { description: 'A fillable base weighted with water for extra stability.', bestFor: 'Windy outdoor locations', feel: 'Heavy, stable' },
  'Frosted': { description: 'A translucent, etched-glass look that obscures visibility.', bestFor: 'Privacy with branding', feel: 'Soft, private' },
  'Perforated': { description: 'Tiny holes let you see out while showing a full graphic from outside.', bestFor: 'Storefront windows', feel: 'Clever, functional' },
  'Clear': { description: 'A fully transparent film with no tint.', bestFor: 'Maximum visibility branding', feel: 'Crisp, transparent' },
  'Inside Glass': { description: 'Applied to the interior surface of the glass.', bestFor: 'Protected, long-term use', feel: 'Protected, subtle' },
  'Outside Glass': { description: 'Applied to the exterior surface of the glass.', bestFor: 'Maximum street visibility', feel: 'Bold, exposed' },
  '130 GSM': { description: 'A lightweight paper suited to high-volume distribution.', bestFor: 'Door-to-door drops', feel: 'Light, economical' },
  '170 GSM': { description: 'A sturdier paper weight with a firmer hand-feel.', bestFor: 'Handouts that need to last', feel: 'Firm, durable' },
  'Weather Resistant': { description: 'Treated to resist fading and moisture over several months outdoors.', bestFor: 'Seasonal outdoor campaigns', feel: 'Durable, dependable' },
  'Heavy Duty': { description: 'Reinforced material built for long-term, multi-season outdoor use.', bestFor: 'Construction sites and long campaigns', feel: 'Rugged, reinforced' },

  // Clothing, Caps & Bags
  'Embroidery': { description: 'Stitched thread branding that holds up to years of wash and wear.', bestFor: 'Long-lasting corporate branding', feel: 'Textured, durable' },
  'Screen Printing': { description: 'Layered ink printing ideal for bold, solid-colour logos.', bestFor: 'Bulk team orders', feel: 'Bold, vibrant' },
  'Screen Print': { description: 'Layered ink printing ideal for bold, solid-colour logos.', bestFor: 'Bulk team orders', feel: 'Bold, vibrant' },
  'DTF Printing': { description: 'Direct-to-film transfer for detailed, full-colour designs.', bestFor: 'Photo-realistic or gradient artwork', feel: 'Sharp, full-colour' },
  'DTG Print': { description: 'Direct-to-garment printing for detailed, full-colour designs on cotton.', bestFor: 'Small-batch detailed artwork', feel: 'Soft-hand, full-colour' },
  'Heat Transfer': { description: 'A printed transfer heat-pressed onto the fabric.', bestFor: 'Quick-turnaround custom designs', feel: 'Smooth, flexible' },
  'Sublimation': { description: 'Dye infused directly into the fabric fibres for a permanent, breathable finish.', bestFor: 'All-over colour and photo-realistic jerseys', feel: 'Vivid, breathable' },
  'Chest': { description: 'A compact placement on the upper front, ideal for logos.', bestFor: 'Standard corporate branding', feel: 'Subtle, professional' },
  'Back': { description: 'A large placement across the upper back.', bestFor: 'High-visibility team branding', feel: 'Bold, visible' },
  'Sleeve': { description: 'A placement on the upper arm.', bestFor: 'Secondary logos or event badges', feel: 'Compact, accent' },
  'Front Panel': { description: 'Placement on the main front-facing panel of the bag.', bestFor: 'Primary corporate branding', feel: 'Prominent, direct' },
  'Side Pocket': { description: 'A smaller placement on the bag’s side pocket.', bestFor: 'Subtle, secondary branding', feel: 'Understated' },
  'Team Logo Only': { description: 'Prints the team crest without individual player details.', bestFor: 'Practice kits and fan merchandise', feel: 'Uniform, simple' },
  'Name & Number': { description: 'Adds an individual player name and number to each jersey.', bestFor: 'Match-day team kits', feel: 'Personalised, official' },
};

function describeOption(value: string) {
  return OPTION_INFO[value] ?? {
    description: `A ${value.toLowerCase()} option for this product.`,
    bestFor: 'General use',
    feel: 'Standard',
  };
}

function formatMoney(currency: string, amount: number) {
  const symbol = currency === 'INR' ? '₹' : `${currency} `;
  return `${symbol}${Math.round(amount).toLocaleString()}`;
}

const PREMIUM_KEYWORDS = ['170 GSM', '250 GSM', '350', 'Premium', 'Heavy Duty', 'Metal', '8 mm', '10 mm', 'Gate Fold', 'Weather Resistant', 'Silk', 'Life Size'];

function premiumMultiplier(...values: Array<string | undefined>): number {
  const hasPremium = values.some((v) => v && PREMIUM_KEYWORDS.some((kw) => v.includes(kw)));
  return hasPremium ? 1.12 : 1;
}

export default function UniversalCustomizer({ product, categorySlug, categoryLabel }: Props) {
  const options = product.customization?.enabled ? product.customization : DEFAULT_CUSTOMIZATION;

  const router = useRouter();
  const { addItem, updateItem } = useCart();
  const { cartId, editingItem } = useCartEdit();

  const [activeThumb, setActiveThumb] = useState(0);
  const favouriteItem: FavouriteItem = {
    id: product.slug ?? product.id,
    slug: product.slug ?? product.id,
    name: product.name,
    imageUrl: product.imageUrl,
    priceDisplay: `${product.currency === 'INR' ? '₹' : product.currency}${product.price.toLocaleString()}`,
    category: categoryLabel,
    route: `/customize/${product.slug ?? product.id}`,
  };

  const [size, setSize] = useState(options.sizes?.[0] ?? '');
  const [orientation, setOrientation] = useState(options.orientations?.[0] ?? '');
  const [sides, setSides] = useState(options.sides?.[0] ?? '');
  const [quantity, setQuantity] = useState(options.quantities?.[0] ?? 100);
  const [finish, setFinish] = useState(options.finishes?.[0] ?? '');
  const [foldType, setFoldType] = useState(options.foldTypes?.[0] ?? '');
  const [paperStock, setPaperStock] = useState(options.paperStocks?.[0] ?? '');
  const [material, setMaterial] = useState(options.materials?.[0] ?? '');
  const [mountingType, setMountingType] = useState(options.mountingTypes?.[0] ?? '');
  const [standType, setStandType] = useState(options.standTypes?.[0] ?? '');
  const [technology, setTechnology] = useState(options.technologies?.[0] ?? '');
  const [placement, setPlacement] = useState(options.placements?.[0] ?? '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.id ?? '');
  const [bodyColor, setBodyColor] = useState(options.bodyColors?.[0]?.id ?? '');
  const [sleeveColor, setSleeveColor] = useState(options.sleeveColors?.[0]?.id ?? '');
  const [collarColor, setCollarColor] = useState(options.collarColors?.[0]?.id ?? '');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express'>('standard');
  const [dynamicSelections, setDynamicSelections] = useState<Record<string, string>>(() =>
    Object.fromEntries((options.optionGroups ?? []).map((g) => [g.key, g.values[0] ?? ''])),
  );

  const [primaryText, setPrimaryText] = useState('');
  const [secondaryText, setSecondaryText] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [playerNumber, setPlayerNumber] = useState('');
  const [backgroundColor, setBackgroundColor] = useState(BG_SWATCHES[0]);
  const [logo, setLogo] = useState<{ name: string; previewUrl: string } | null>(null);
  const [designFile, setDesignFile] = useState<{ name: string; previewUrl: string } | null>(null);

  const [specsOpen, setSpecsOpen] = useState(false);
  const [optionsDrawerOpen, setOptionsDrawerOpen] = useState(false);
  const [designerOpen, setDesignerOpen] = useState(false);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const designInputRef = useRef<HTMLInputElement>(null);

  // Prefill every selection from the saved cart item when arriving via "Edit".
  useEffect(() => {
    if (!editingItem) return;
    const c = editingItem.customization;
    const asString = (v: unknown) => (typeof v === 'string' ? v : undefined);

    if (asString(c.size)) setSize(c.size as string);
    if (asString(c.orientation)) setOrientation(c.orientation as string);
    if (asString(c.sides)) setSides(c.sides as string);
    if (asString(c.finish)) setFinish(c.finish as string);
    if (asString(c.foldType)) setFoldType(c.foldType as string);
    if (asString(c.paperStock)) setPaperStock(c.paperStock as string);
    if (asString(c.material)) setMaterial(c.material as string);
    if (asString(c.mountingType)) setMountingType(c.mountingType as string);
    if (asString(c.standType)) setStandType(c.standType as string);
    if (asString(c.technology)) setTechnology(c.technology as string);
    if (asString(c.placement)) setPlacement(c.placement as string);
    setQuantity(editingItem.quantity);
    setDeliverySpeed(/express/i.test(editingItem.deliveryOption) ? 'express' : 'standard');
    

    const colorId = product.colors?.find((col) => col.name === c.color)?.id;
    if (colorId) setSelectedColor(colorId);
    const bodyColorId = options.bodyColors?.find((col) => col.name === c.bodyColor)?.id;
    if (bodyColorId) setBodyColor(bodyColorId);
    const sleeveColorId = options.sleeveColors?.find((col) => col.name === c.sleeveColor)?.id;
    if (sleeveColorId) setSleeveColor(sleeveColorId);
    const collarColorId = options.collarColors?.find((col) => col.name === c.collarColor)?.id;
    if (collarColorId) setCollarColor(collarColorId)

    if (asString(c.name)) setPrimaryText(c.name as string);
    if (asString(c.companyTagline)) setSecondaryText(c.companyTagline as string);
    if (asString(c.playerName)) setPlayerName(c.playerName as string);
    if (asString(c.playerNumber)) setPlayerNumber(c.playerNumber as string);
    if (asString(c.backgroundColor)) setBackgroundColor(c.backgroundColor as string);

    const dynamicKeys = new Set((options.optionGroups ?? []).map((g) => g.key));
    setDynamicSelections((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(c)) {
        if (dynamicKeys.has(key) && asString(c[key])) next[key] = c[key] as string;
      }
      return next;
    });

    if (editingItem.uploadedFiles.logo) setLogo(editingItem.uploadedFiles.logo);
    if (editingItem.uploadedFiles.design) setDesignFile(editingItem.uploadedFiles.design);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  // Only one real image source exists today (product.imageUrl) — de-duped
  // into a single-entry array instead of repeating it across fixed slots.
  // Once products can carry multiple images, spreading that array in here
  // (still deduplicated) will make the thumbnail strip grow automatically.
  const galleryImages = useMemo(
    () => Array.from(new Set([product.imageUrl].filter(Boolean))),
    [product.imageUrl],
  );

  const baseQuantity = options.quantities?.[0] ?? 100;
  const pricing = useMemo(() => {
    const quantityMultiplier = Math.max(quantity / baseQuantity, 1);
    const materialFactor = premiumMultiplier(paperStock, material, foldType, finish);
    const subtotal = product.price * quantityMultiplier * materialFactor;
    const expressSurcharge = deliverySpeed === 'express' ? subtotal * 0.2 : 0;
    const total = subtotal + expressSurcharge;
    const perUnit = total / Math.max(quantity, 1);
    return { total, perUnit };
  }, [quantity, baseQuantity, product.price, deliverySpeed, paperStock, material, foldType, finish]);

  async function handleAddToCart() {
    const colorName = product.colors?.find((col) => col.id === selectedColor)?.name;
    const bodyColorName = options.bodyColors?.find((col) => col.id === bodyColor)?.name;
    const sleeveColorName = options.sleeveColors?.find((col) => col.id === sleeveColor)?.name;
    const collarColorName = options.collarColors?.find((col) => col.id === collarColor)?.name;

    const customization: Record<string, string | number | boolean> = {
      ...(size && { size }),
      ...(orientation && { orientation }),
      ...(sides && { sides }),
      ...(finish && { finish }),
      ...(foldType && { foldType }),
      ...(paperStock && { paperStock }),
      ...(material && { material }),
      ...(mountingType && { mountingType }),
      ...(standType && { standType }),
      ...(technology && { technology }),
      ...(placement && { placement }),
      ...(colorName && { color: colorName }),
      ...(bodyColorName && { bodyColor: bodyColorName }),
      ...(sleeveColorName && { sleeveColor: sleeveColorName }),
      ...(collarColorName && { collarColor: collarColorName }),
      ...(primaryText && { name: primaryText }),
      ...(secondaryText && { companyTagline: secondaryText }),
      ...(playerName && { playerName }),
      ...(playerNumber && { playerNumber }),
      ...(options.allowBackgroundColor && { backgroundColor }),
      ...dynamicSelections,
    };

    const result = await submitCartItem({
      cartId: cartId ?? undefined,
      productId: product.id,
      slug: product.slug ?? product.id,
      category: categoryLabel,
      productName: product.name,
      price: pricing.perUnit,
      quantity,
      image: product.imageUrl,
      route: `/customize/${product.slug ?? product.id}`,
      customization,
      files: { logo, design: designFile },
      deliveryOption: deliverySpeed === 'express' ? 'Express Delivery' : 'Standard Delivery',
      addItem,
      updateItem,
    });

    if (result.ok) {
      router.push('/cart');
      return;
    }
    if (result.error) window.alert(result.error);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>, setter: (v: { name: string; previewUrl: string } | null) => void) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter({ name: file.name, previewUrl: reader.result as string });
    reader.readAsDataURL(file);
  }

  const detailOptionGroups: Array<{ label: string; values: string[] }> = [
    ...(options.sizes && options.sizes.length > 0 ? [{ label: 'Size', values: options.sizes }] : []),
    ...(options.finishes && options.finishes.length > 0 ? [{ label: 'Finish', values: options.finishes }] : []),
    ...(options.foldTypes && options.foldTypes.length > 0 ? [{ label: 'Fold Type', values: options.foldTypes }] : []),
    ...(options.paperStocks && options.paperStocks.length > 0 ? [{ label: 'Paper Stock', values: options.paperStocks }] : []),
    ...(options.materials && options.materials.length > 0 ? [{ label: 'Material', values: options.materials }] : []),
    ...(options.mountingTypes && options.mountingTypes.length > 0 ? [{ label: 'Mounting', values: options.mountingTypes }] : []),
    ...(options.standTypes && options.standTypes.length > 0 ? [{ label: 'Stand Type', values: options.standTypes }] : []),
    ...(options.technologies && options.technologies.length > 0 ? [{ label: 'Customization Technology', values: options.technologies }] : []),
    ...(options.placements && options.placements.length > 0 ? [{ label: 'Decoration Area', values: options.placements }] : []),
    ...(options.optionGroups ?? []).map((g) => ({ label: g.label, values: g.values })),
  ];

  // All currently-selected values across every group, used to evaluate incompatiblePairs.
  const currentSelections = [
    size, orientation, sides, finish, foldType, paperStock, material, mountingType, standType,
    technology, ...Object.values(dynamicSelections),
  ].filter(Boolean);

  function isIncompatible(value: string): boolean {
    if (!options.incompatiblePairs) return false;
    return currentSelections.some((sel) =>
      sel !== value && options.incompatiblePairs!.some(
        ([a, b]) => (a === value && b === sel) || (b === value && a === sel),
      ),
    );
  }

  // Fixed SKU traits (already baked into which specific product this page is)
  // shown as read-only info badges rather than customize-time selectors.
  const infoAttributes = product.attributes as Record<string, string | string[]> | undefined;
  const INFO_BADGE_KEYS = [
    'gender', 'material', 'capacity', 'laptopSize', 'compartments',
    'apronType', 'sportType', 'department', 'fitType', 'fit', 'handleType',
    'mechanism',
  ];
  const infoBadges: string[] = INFO_BADGE_KEYS
    .map((k) => infoAttributes?.[k])
    .filter((v): v is string => typeof v === 'string');
  if (infoAttributes?.laptopCompatible === 'Yes') infoBadges.push('Laptop Compatible');

  const hasPersonalization = options.allowText || options.allowLogoUpload || options.allowImageUpload || options.allowBackgroundColor;
  const personalizeTitle = options.allowText ? (options.personalizeSectionTitle ?? 'Personalize Your Order') : 'Upload Your Design';

  return (
    <>
    <main className="w-full px-5 py-8 sm:px-6 lg:px-7 lg:py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-1.5 text-[13px] text-slate-500">
        <Link href="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/category/${categorySlug}`} className="hover:text-slate-700">{categoryLabel}</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-slate-800">Customize</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[11fr_9fr] lg:gap-10">
        {/* LEFT: product gallery + live preview */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,0.08)]">
            <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm backdrop-blur-sm">
              Live Preview
            </span>
            <FavouriteButton
              product={favouriteItem}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition hover:scale-105"
              iconClassName="h-4.5 w-4.5"
              inactiveIconClassName="text-slate-500"
            />

            <div className="relative aspect-[4/3] w-full bg-slate-100">
              {product.imageUrl ? (
                <img
                  src={galleryImages[activeThumb]}
                  alt={product.imageAlt ?? product.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center" style={{ backgroundColor }}>
                  <p className="max-w-[240px] text-center text-[16px] font-semibold text-white">{product.name}</p>
                </div>
              )}

              {/* Prev / Next */}
              <button
                type="button"
                onClick={() => setActiveThumb((i) => (i - 1 + galleryImages.length) % galleryImages.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
              >
                <ChevronLeft className="h-4.5 w-4.5 text-slate-700" />
              </button>
              <button
                type="button"
                onClick={() => setActiveThumb((i) => (i + 1) % galleryImages.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
              >
                <ChevronRight className="h-4.5 w-4.5 text-slate-700" />
              </button>

              {/* Live personalization overlay */}
              {(primaryText || secondaryText || logo || playerName || playerNumber) && (
                <div
                  className="absolute inset-x-4 bottom-4 rounded-xl border border-white/40 px-4 py-3 shadow-lg backdrop-blur-sm"
                  style={{ backgroundColor: `${backgroundColor}E6` }}
                >
                  <div className="flex items-center gap-3">
                    {logo && <img src={logo.previewUrl} alt="Logo preview" className="h-9 w-9 rounded object-contain" />}
                    <div className="min-w-0">
                      {primaryText && (
                        <p
                          className="truncate text-[14px] font-semibold"
                          style={{ color: backgroundColor === '#FFFFFF' ? '#0F172A' : '#FFFFFF' }}
                        >
                          {primaryText}
                        </p>
                      )}
                      {secondaryText && (
                        <p
                          className="truncate text-[12px]"
                          style={{ color: backgroundColor === '#FFFFFF' ? '#475569' : '#E2E8F0' }}
                        >
                          {secondaryText}
                        </p>
                      )}
                      {(playerName || playerNumber) && (
                        <p
                          className="truncate text-[15px] font-black uppercase tracking-wide"
                          style={{ color: backgroundColor === '#FFFFFF' ? '#0F172A' : '#FFFFFF' }}
                        >
                          {playerName}{playerName && playerNumber ? ' · ' : ''}{playerNumber && `#${playerNumber}`}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2.5 border-t border-slate-100 p-3">
              {galleryImages.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveThumb(i)}
                  className={`h-16 w-16 flex-none overflow-hidden rounded-lg border-2 transition ${
                    activeThumb === i ? 'border-blue-600' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-[13px] text-slate-400">
            Live preview reflects your text and logo — final print may vary slightly
          </p>
        </div>

        {/* RIGHT: configuration panel */}
        <div className="flex flex-col gap-7">
          <div>
            <h1 className="text-[26px] font-bold leading-tight text-slate-900 lg:text-[30px]">{product.name}</h1>
            {product.subtitle && <p className="mt-1.5 text-[15px] text-slate-500">{product.subtitle}</p>}
            {product.description && <p className="mt-1.5 text-[14px] text-slate-500">{product.description}</p>}

            {(infoBadges.length > 0 || options.technologyLabel) && (
              <div className="mt-2 flex flex-wrap gap-2">
                {infoBadges.map((label) => (
                  <span key={label} className="rounded-full bg-slate-100 px-2.5 py-1 text-[12px] font-semibold text-slate-600">{label}</span>
                ))}
                {options.technologyLabel && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[12px] font-semibold text-slate-600">{options.technologyLabel}</span>
                )}
              </div>
            )}

            {typeof product.rating === 'number' && (
              <div className="mt-3 flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className={`h-4 w-4 ${i <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`} />
                  ))}
                </div>
                <span className="text-[13px] font-semibold text-slate-700">{product.rating}</span>
                <span className="text-[13px] text-slate-400">
                  ({product.reviewCount.toLocaleString()} Customer Reviews)
                </span>
              </div>
            )}
          </div>

          {/* Pricing */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-[28px] font-black text-slate-950">{formatMoney(product.currency, pricing.total)}</span>
              <span className="text-[14px] text-slate-500">total for {quantity.toLocaleString()} pcs</span>
            </div>
            <p className="mt-1 text-[13px] text-slate-500">
              {formatMoney(product.currency, pricing.perUnit)} per unit
            </p>

            {/* Delivery selector */}
            <div className="mt-4">
              <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                <Truck className="h-4 w-4" /> Delivery Speed
              </p>
              <div className="grid grid-cols-2 gap-2">
                <SegmentButton active={deliverySpeed === 'standard'} onClick={() => setDeliverySpeed('standard')}>
                  Standard · 3–5 days
                </SegmentButton>
                <SegmentButton active={deliverySpeed === 'express'} onClick={() => setDeliverySpeed('express')}>
                  Express · 1–2 days (+20%)
                </SegmentButton>
              </div>
            </div>
          </div>

          {/* Colour — zone-specific swatches for fully custom apparel, otherwise one generic swatch set */}
          {(options.bodyColors?.length || options.sleeveColors?.length || options.collarColors?.length) ? (
            <div className="flex flex-col gap-4">
              {options.bodyColors && options.bodyColors.length > 0 && (
                <ColorSwatchField label="Body Colour" colors={options.bodyColors} selected={bodyColor} onChange={setBodyColor} />
              )}
              {options.sleeveColors && options.sleeveColors.length > 0 && (
                <ColorSwatchField label="Sleeve Colour" colors={options.sleeveColors} selected={sleeveColor} onChange={setSleeveColor} />
              )}
              {options.collarColors && options.collarColors.length > 0 && (
                <ColorSwatchField label="Collar Colour" colors={options.collarColors} selected={collarColor} onChange={setCollarColor} />
              )}
            </div>
          ) : (
            product.colors && product.colors.length > 0 && (
              <ColorSwatchField label={options.colorLabel ?? 'Colour'} colors={product.colors} selected={selectedColor} onChange={setSelectedColor} />
            )
          )}

          {/* Dynamic option groups — dense: dropdown for long lists, segmented for 2, cards for 3-4 */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {options.technologies && options.technologies.length > 0 && (
              <OptionField label="Customization Technology" values={options.technologies} selected={technology} onChange={setTechnology} />
            )}
            {options.placements && options.placements.length > 0 && (
              <OptionField label="Decoration Area" values={options.placements} selected={placement} onChange={setPlacement} />
            )}
            {options.sizes && options.sizes.length > 0 && (
              <OptionField label="Size" values={options.sizes} selected={size} onChange={setSize} isDisabled={isIncompatible} />
            )}
            {options.orientations && options.orientations.length > 0 && (
              <OptionField label="Orientation" values={options.orientations} selected={orientation} onChange={setOrientation} />
            )}
            {options.sides && options.sides.length > 0 && (
              <OptionField label="Print Sides" values={options.sides} selected={sides} onChange={setSides} />
            )}
            {options.foldTypes && options.foldTypes.length > 0 && (
              <OptionField label="Fold" values={options.foldTypes} selected={foldType} onChange={setFoldType} />
            )}
            {options.paperStocks && options.paperStocks.length > 0 && (
              <OptionField label="Paper Stock" values={options.paperStocks} selected={paperStock} onChange={setPaperStock} />
            )}
            {options.materials && options.materials.length > 0 && (
              <OptionField label="Material" values={options.materials} selected={material} onChange={setMaterial} />
            )}
            {options.standTypes && options.standTypes.length > 0 && (
              <OptionField label="Stand Type" values={options.standTypes} selected={standType} onChange={setStandType} />
            )}
            {options.mountingTypes && options.mountingTypes.length > 0 && (
              <OptionField label="Mounting" values={options.mountingTypes} selected={mountingType} onChange={setMountingType} />
            )}
            {options.finishes && options.finishes.length > 0 && (
              <OptionField label="Finish" values={options.finishes} selected={finish} onChange={setFinish} isDisabled={isIncompatible} />
            )}
            {(options.optionGroups ?? []).map((group) => (
              <OptionField
                key={group.key}
                label={group.label}
                values={group.values}
                selected={dynamicSelections[group.key] ?? group.values[0]}
                onChange={(v) => setDynamicSelections((prev) => ({ ...prev, [group.key]: v }))}
                isDisabled={isIncompatible}
              />
            ))}
            {options.quantities && options.quantities.length > 0 && (
              <OptionField
                label="Quantity"
                values={options.quantities}
                selected={quantity}
                onChange={setQuantity}
                formatLabel={(q) => `${q.toLocaleString()} pcs`}
              />
            )}
          </div>

          {/* Specs & Templates / Product Options triggers */}
          <div className="flex flex-col gap-2 border-y border-slate-200 py-4">
            <button
              type="button"
              onClick={() => setSpecsOpen(true)}
              className="flex items-center justify-between rounded-xl px-1 py-2 text-left text-[15px] font-semibold text-slate-800 transition hover:text-blue-700"
            >
              <span className="flex items-center gap-2"><FileText className="h-4.5 w-4.5" /> Specs &amp; Templates</span>
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setOptionsDrawerOpen(true)}
              className="flex items-center justify-between rounded-xl px-1 py-2 text-left text-[15px] font-semibold text-slate-800 transition hover:text-blue-700"
            >
              <span className="flex items-center gap-2"><Settings2 className="h-4.5 w-4.5" /> Product Options</span>
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Player Name & Number — jersey-specific, independent of the generic card personalization block */}
          {options.allowPlayerNameNumber && (
            <div className="rounded-2xl border border-slate-200 p-5">
              <h2 className="text-[16px] font-bold text-slate-900">Player Name &amp; Number</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                    <Type className="h-4 w-4" /> Player Name
                  </label>
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g. SHARMA"
                    maxLength={20}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-[15px] uppercase text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Jersey Number</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={playerNumber}
                    onChange={(e) => setPlayerNumber(e.target.value.replace(/\D/g, '').slice(0, 2))}
                    placeholder="7"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-[15px] text-slate-900 outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Personalization */}
          {hasPersonalization && (
            <div className="rounded-2xl border border-slate-200 p-5">
              <h2 className="text-[16px] font-bold text-slate-900">{personalizeTitle}</h2>

              {options.allowText && (
                <div className="mt-4 flex flex-col gap-3">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                      <Type className="h-4 w-4" /> Name / Title
                    </label>
                    <input
                      type="text"
                      value={primaryText}
                      onChange={(e) => setPrimaryText(e.target.value)}
                      placeholder="e.g. Priya Sharma, Founder"
                      maxLength={60}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-[15px] text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13px] font-semibold text-slate-700">Company / Tagline (optional)</label>
                    <input
                      type="text"
                      value={secondaryText}
                      onChange={(e) => setSecondaryText(e.target.value)}
                      placeholder="e.g. Printora Studio"
                      maxLength={60}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-[15px] text-slate-900 outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              {options.allowLogoUpload && (
                <div className="mt-4">
                  <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                    <ImagePlus className="h-4 w-4" /> Upload Logo
                  </label>
                  <UploadBox file={logo} onChoose={() => logoInputRef.current?.click()} onRemove={() => setLogo(null)} />
                  <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, setLogo)} />
                </div>
              )}

              {options.allowImageUpload && (
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                      <ImagePlus className="h-4 w-4" /> Upload Your Design
                    </label>
                    <button
                      type="button"
                      onClick={() => setDesignerOpen(true)}
                      className="flex items-center gap-1 text-[13px] font-semibold text-blue-600 hover:underline"
                    >
                      <Images className="h-3.5 w-3.5" /> Browse Designs
                    </button>
                  </div>
                  <UploadBox file={designFile} onChoose={() => designInputRef.current?.click()} onRemove={() => setDesignFile(null)} />
                  <input ref={designInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e, setDesignFile)} />
                </div>
              )}

              {options.allowBackgroundColor && (
                <div className="mt-4">
                  <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-slate-700">
                    <Palette className="h-4 w-4" /> Background Colour
                  </label>
                  <div className="flex gap-2">
                    {BG_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setBackgroundColor(hex)}
                        style={{ backgroundColor: hex }}
                        className={`h-8 w-8 rounded-full border-2 transition ${backgroundColor === hex ? 'scale-110 border-blue-600' : 'border-slate-200'}`}
                        aria-label={hex}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3.5 text-[16px] font-semibold text-white transition hover:bg-blue-700 active:scale-95"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            {cartId ? 'Update Cart' : 'Add to Cart'} — {formatMoney(product.currency, pricing.total)}
          </button>
        </div>
      </div>

      {specsOpen && (
        <SpecsModal
          product={product}
          size={size || options.sizes?.[0]}
          onClose={() => setSpecsOpen(false)}
        />
      )}

      {optionsDrawerOpen && (
        <ProductOptionsDrawer groups={detailOptionGroups} onClose={() => setOptionsDrawerOpen(false)} />
      )}
    </main>

    {designerOpen && (
      <DesignEditor
        productName={product.name}
        productImageUrl={product.imageUrl}
        selectionSummary={`${product.colors?.find((c) => c.id === selectedColor)?.name ?? ''}${size ? ` · Size ${size}` : ''} · ${quantity.toLocaleString()} pcs`}
        onClose={() => setDesignerOpen(false)}
        onSave={setDesignFile}
      />
    )}
    </>
  );
}

/* ── Small building blocks ─────────────────────────────────── */

function ColorSwatchField({ label, colors, selected, onChange }: { label: string; colors: ProductColor[]; selected: string; onChange: (id: string) => void }) {
  const activeName = colors.find((c) => c.id === selected)?.name;
  return (
    <div>
      <p className="mb-2 text-[14px] font-semibold text-slate-800">{label}{activeName ? ` — ${activeName}` : ''}</p>
      <div className="flex flex-wrap gap-2.5">
        {colors.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onChange(c.id)}
            title={c.name}
            aria-label={c.name}
            style={{ backgroundColor: c.value }}
            className={`h-8 w-8 rounded-full border-2 transition ${selected === c.id ? 'scale-110 border-blue-600' : 'border-slate-200'}`}
          />
        ))}
      </div>
    </div>
  );
}

function pickFieldStyle(length: number): 'segment' | 'card' | 'dropdown' {
  if (length <= 3) return 'segment';
  return 'dropdown';
}

function OptionField<T extends string | number>({
  label, values, selected, onChange, formatLabel, isDisabled,
}: {
  label: string;
  values: T[];
  selected: T;
  onChange: (value: T) => void;
  formatLabel?: (value: T) => string;
  isDisabled?: (value: T) => boolean;
}) {
  const fmt = formatLabel ?? ((v: T) => String(v));
  const style = pickFieldStyle(values.length);

  if (style === 'dropdown') {
    return (
      <div>
        <label className="mb-2 block text-[14px] font-semibold text-slate-800">{label}</label>
        <div className="relative">
          <select
            value={String(selected)}
            onChange={(e) => {
              const match = values.find((v) => String(v) === e.target.value);
              if (match !== undefined) onChange(match);
            }}
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 pr-9 text-[14px] font-medium text-slate-800 outline-none focus:border-blue-500"
          >
            {values.map((v) => (
              <option key={String(v)} value={String(v)} disabled={isDisabled?.(v)}>{fmt(v)}{isDisabled?.(v) ? ' (unavailable)' : ''}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-2 text-[14px] font-semibold text-slate-800">{label}</p>
      <div className="flex flex-wrap gap-2">
        {values.map((v) => (
          <OptionControl
            key={String(v)}
            label={fmt(v)}
            active={v === selected}
            style={style}
            disabled={isDisabled?.(v)}
            onClick={() => onChange(v)}
          />
        ))}
      </div>
    </div>
  );
}

function OptionControl({ label, active, style, disabled, onClick }: { label: string; active: boolean; style: 'card' | 'segment'; disabled?: boolean; onClick: () => void }) {
  if (style === 'segment') {
    return <SegmentButton active={active} disabled={disabled} onClick={onClick}>{label}</SegmentButton>;
  }
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={disabled ? 'Not available with your current selection' : undefined}
      className={`flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-[14px] font-medium transition ${
        disabled
          ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through'
          : active
          ? 'border-blue-600 bg-blue-50 text-blue-700'
          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
      }`}
    >
      {active && !disabled && <Check className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
}

function SegmentButton({ active, disabled, onClick, children }: { active: boolean; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      disabled={disabled}
      title={disabled ? 'Not available with your current selection' : undefined}
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-3.5 py-2 text-[13.5px] font-semibold transition ${
        disabled
          ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through'
          : active
          ? 'border-blue-600 bg-blue-50 text-blue-700'
          : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
      }`}
    >
      {children}
    </button>
  );
}

function UploadBox({ file, onChoose, onRemove }: { file: { name: string; previewUrl: string } | null; onChoose: () => void; onRemove: () => void }) {
  if (!file) {
    return (
      <button
        type="button"
        onClick={onChoose}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 py-6 text-[14px] font-medium text-slate-500 transition hover:border-blue-400 hover:text-blue-600"
      >
        <ImagePlus className="h-5 w-5" /> Click to upload an image
      </button>
    );
  }
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
      <img src={file.previewUrl} alt={file.name} className="h-12 w-12 flex-none rounded-lg object-cover" />
      <p className="min-w-0 flex-1 truncate text-[13.5px] text-slate-600">{file.name}</p>
      <button type="button" onClick={onChoose} className="text-[13px] font-semibold text-blue-600 hover:underline">Replace</button>
      <button type="button" onClick={onRemove} aria-label="Remove file" className="text-slate-400 hover:text-rose-500">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ── Specs & Templates modal ───────────────────────────────── */

function SpecsModal({ product, size, onClose }: { product: CategoryProduct; size?: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-[17px] font-bold text-slate-900">Specs &amp; Templates</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">
          <p className="text-[14px] font-semibold text-slate-500">{product.name}</p>
          <dl className="mt-4 space-y-4 text-[14px]">
            <SpecRow label="Size" value={size ?? 'Standard (88.9 × 50.8 mm)'} />
            <SpecRow label="Bleed" value="2mm bleed required on all sides" />
            <SpecRow label="Safe Area" value="Keep text and logos at least 5mm from the trim edge" />
            <SpecRow label="Resolution" value="300 DPI minimum for crisp printing" />
            <SpecRow label="File Formats" value="PDF, AI, PNG, or JPEG — CMYK colour mode preferred" />
          </dl>
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-[13.5px] text-slate-500">
            Template download not available in this demo.
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[12px] font-bold uppercase tracking-[0.1em] text-slate-400">{label}</dt>
      <dd className="mt-0.5 text-slate-800">{value}</dd>
    </div>
  );
}

/* ── Product Options drawer ────────────────────────────────── */

function ProductOptionsDrawer({ groups, onClose }: { groups: Array<{ label: string; values: string[] }>; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60">
      <div className="flex h-full w-full max-w-md flex-col overflow-hidden bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-[17px] font-bold text-slate-900">Product Options</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {groups.length === 0 && (
            <p className="text-[14px] text-slate-500">No additional configurable options for this product.</p>
          )}
          {groups.map((group) => (
            <div key={group.label} className="mb-6">
              <h3 className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-slate-400">{group.label}</h3>
              <div className="flex flex-col gap-3">
                {group.values.map((value) => {
                  const info = describeOption(value);
                  return (
                    <div key={value} className="rounded-xl border border-slate-200 p-4">
                      <p className="text-[15px] font-semibold text-slate-900">{value}</p>
                      <p className="mt-1 text-[13.5px] text-slate-500">{info.description}</p>
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-slate-400">
                        <span><span className="font-semibold text-slate-500">Best for:</span> {info.bestFor}</span>
                        <span><span className="font-semibold text-slate-500">Feel:</span> {info.feel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
