"""Catalogue and retrieval logic for JanSahayak languages."""

from app.schemas.language import Language


_LANGUAGES = (
    Language(
        code="en",
        name="English",
        native_name="English",
        scripts=["Latin"],
    ),
    Language(
        code="as",
        name="Assamese",
        native_name="অসমীয়া",
        scripts=["Assamese"],
    ),
    Language(
        code="bn",
        name="Bengali",
        native_name="বাংলা",
        scripts=["Bengali"],
    ),
    Language(
        code="brx",
        name="Bodo",
        native_name="बड़ो",
        scripts=["Devanagari"],
    ),
    Language(
        code="doi",
        name="Dogri",
        native_name="डोगरी",
        scripts=["Devanagari", "Takri"],
    ),
    Language(
        code="gu",
        name="Gujarati",
        native_name="ગુજરાતી",
        scripts=["Gujarati"],
    ),
    Language(
        code="hi",
        name="Hindi",
        native_name="हिन्दी",
        scripts=["Devanagari"],
    ),
    Language(
        code="kn",
        name="Kannada",
        native_name="ಕನ್ನಡ",
        scripts=["Kannada"],
    ),
    Language(
        code="ks",
        name="Kashmiri",
        native_name="कॉशुर",
        scripts=["Perso-Arabic", "Devanagari"],
    ),
    Language(
        code="kok",
        name="Konkani",
        native_name="कोंकणी",
        scripts=["Devanagari", "Roman", "Kannada", "Malayalam"],
    ),
    Language(
        code="mai",
        name="Maithili",
        native_name="मैथिली",
        scripts=["Devanagari", "Tirhuta"],
    ),
    Language(
        code="ml",
        name="Malayalam",
        native_name="മലയാളം",
        scripts=["Malayalam"],
    ),
    Language(
        code="mni",
        name="Manipuri (Meitei)",
        native_name="মৈতৈলোন্",
        scripts=["Meitei Mayek", "Bengali"],
    ),
    Language(
        code="mr",
        name="Marathi",
        native_name="मराठी",
        scripts=["Devanagari"],
    ),
    Language(
        code="ne",
        name="Nepali",
        native_name="नेपाली",
        scripts=["Devanagari"],
    ),
    Language(
        code="or",
        name="Odia",
        native_name="ଓଡ଼ିଆ",
        scripts=["Odia"],
    ),
    Language(
        code="pa",
        name="Punjabi",
        native_name="ਪੰਜਾਬੀ",
        scripts=["Gurmukhi", "Shahmukhi"],
    ),
    Language(
        code="sa",
        name="Sanskrit",
        native_name="संस्कृतम्",
        scripts=["Devanagari"],
    ),
    Language(
        code="sat",
        name="Santali",
        native_name="ᱥᱟᱱᱛᱟᱲᱤ",
        scripts=["Ol Chiki", "Devanagari", "Bengali"],
    ),
    Language(
        code="sd",
        name="Sindhi",
        native_name="سنڌي",
        scripts=["Perso-Arabic", "Devanagari"],
    ),
    Language(
        code="ta",
        name="Tamil",
        native_name="தமிழ்",
        scripts=["Tamil"],
    ),
    Language(
        code="te",
        name="Telugu",
        native_name="తెలుగు",
        scripts=["Telugu"],
    ),
    Language(
        code="ur",
        name="Urdu",
        native_name="اردو",
        scripts=["Perso-Arabic"],
    ),
)


def get_supported_languages() -> list[Language]:
    """Return all languages in the JanSahayak catalogue."""
    return list(_LANGUAGES)


def get_language_by_code(code: str) -> Language | None:
    """Find a language using its unique code."""
    return next(
        (language for language in _LANGUAGES if language.code == code),
        None,
    )