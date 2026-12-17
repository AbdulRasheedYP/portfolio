import React, { useState, useEffect, useRef } from "react";
import { Save, Loader2, Image as ImageIcon } from "lucide-react";
import { usePortfolio } from "../../../context/PortfolioContext";
import { useToast } from "../../../context/ToastContext";
import { updateMediaSettings } from "../../../firebase/services";
import { ImageUploader } from "../ImageUploader";

const SECTION_BG_FIELDS = [
  { key: "bgHero", label: "Hero Section Background", aspectRatio: null },
  { key: "bgAbout", label: "About Section Background", aspectRatio: null },
  { key: "bgJourney", label: "Journey Section Background", aspectRatio: null },
  { key: "journeyBanner", label: "Journey Bottom Wide Banner", aspectRatio: 1140 / 300 },
  { key: "bgSkills", label: "Skills Section Background", aspectRatio: null },
  { key: "bgServices", label: "Services Section Background", aspectRatio: null },
  { key: "bgProjects", label: "Projects Section Background", aspectRatio: null },
  { key: "bgContact", label: "Contact Section Background", aspectRatio: null }
];

const GALLERY_KEYS = ["bgGal1", "bgGal2", "bgGal3", "bgGal4", "bgGal5", "bgGal6", "bgGal7"];

export const BackgroundsTab = () => {
  const { settings } = usePortfolio();
  const toast = useToast();

  const [formData, setFormData] = useState({
    bgHero: "",
    bgAbout: "",
    bgJourney: "",
    journeyBanner: "",
    bgSkills: "",
    bgServices: "",
    bgProjects: "",
    bgContact: "",
    bgGal1: "",
    bgGal2: "",
    bgGal3: "",
    bgGal4: "",
    bgGal5: "",
    bgGal6: "",
    bgGal7: ""
  });
  const [saving, setSaving] = useState(false);
  const dirtyKeysRef = useRef(new Set());

  useEffect(() => {
    if (!settings) return;
    setFormData((prev) => {
      const next = { ...prev };
      const allKeys = [...SECTION_BG_FIELDS.map((f) => f.key), ...GALLERY_KEYS];
      for (const key of allKeys) {
        if (!dirtyKeysRef.current.has(key)) {
          next[key] = settings[key] || "";
        }
      }
      return next;
    });
  }, [settings]);

  const handleFieldChange = (key, url) => {
    dirtyKeysRef.current.add(key);
    setFormData((prev) => ({ ...prev, [key]: url }));
  };

  const handleFieldCommit = async (group, key, label, url) => {
    try {
      await updateMediaSettings({ [group]: { [key]: url || "" } });
      dirtyKeysRef.current.delete(key);
      toast.success(url ? `${label} saved!` : `${label} removed!`);
    } catch (err) {
      console.error(err);
      toast.error(`Failed to save ${label}: ` + err.message);
      throw err;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const backgrounds = {
        bgHero: formData.bgHero || "",
        bgAbout: formData.bgAbout || "",
        bgJourney: formData.bgJourney || "",
        journeyBanner: formData.journeyBanner || "",
        bgSkills: formData.bgSkills || "",
        bgServices: formData.bgServices || "",
        bgProjects: formData.bgProjects || "",
        bgContact: formData.bgContact || ""
      };

      const gallery = {
        bgGal1: formData.bgGal1 || "",
        bgGal2: formData.bgGal2 || "",
        bgGal3: formData.bgGal3 || "",
        bgGal4: formData.bgGal4 || "",
        bgGal5: formData.bgGal5 || "",
        bgGal6: formData.bgGal6 || "",
        bgGal7: formData.bgGal7 || ""
      };

      await updateMediaSettings({ backgrounds, gallery });
      dirtyKeysRef.current.clear();
      toast.success("Backgrounds & Gallery images updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save backgrounds: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Backgrounds & Gallery Media</h2>
          <p className="text-sm text-slate-400">
            Upload custom backgrounds for each portfolio section or configure your Life & Work gallery photos. Uploads save automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-black bg-primary hover:bg-primary-hover disabled:opacity-60 transition-all text-sm shadow-md shadow-primary/20 shrink-0 self-start sm:self-auto"
        >
          {saving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Save All Media</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section Backgrounds */}
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-primary" />
            <span>Section Backgrounds</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECTION_BG_FIELDS.map(({ key, label, aspectRatio }) => (
              <ImageUploader
                key={key}
                label={label}
                value={formData[key]}
                onChange={(url) => handleFieldChange(key, url)}
                onCommit={(url) => handleFieldCommit("backgrounds", key, label, url)}
                folder="backgrounds"
                aspectRatio={aspectRatio}
              />
            ))}
          </div>
        </div>

        {/* Life & Work Gallery */}
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-primary" />
            <span>Life & Work Gallery Photos</span>
          </h3>
          <p className="text-xs text-slate-400">
            Leave blank if you prefer to hide the gallery section on your portfolio.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GALLERY_KEYS.map((key, idx) => {
              const label = `Gallery Image #${idx + 1}`;
              return (
                <ImageUploader
                  key={key}
                  label={label}
                  value={formData[key]}
                  onChange={(url) => handleFieldChange(key, url)}
                  onCommit={(url) => handleFieldCommit("gallery", key, label, url)}
                  folder="gallery"
                />
              );
            })}
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-black bg-primary hover:bg-primary-hover disabled:opacity-60 transition-all text-sm shadow-md shadow-primary/20"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save All Media</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
