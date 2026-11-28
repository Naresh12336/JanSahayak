"""Catalog of the six planned JanSahayak service modules."""

from app.schemas.service import ServiceModule
from app.services.language_service import get_supported_languages

_CATALOGUE_LANGUAGE_CODES = [
    language.code for language in get_supported_languages()
]

_PLANNED_SERVICES: tuple[ServiceModule, ...] = (
    ServiceModule(
        id="government-application-assistant",
        slug="government-application-assistant",
        order=1,
        name="Government Application Assistant",
        category="Applications & Forms",
        status="planned",
        summary=(
            "Guided voice-first assistance for preparing and reviewing citizen "
            "government applications in plain language."
        ),
        capabilities_planned=[
            "Step-by-step voice form guidance",
            "Eligibility & checklist preparation",
            "Multilingual application summary before submission",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
    ServiceModule(
        id="civic-grievance-assistant",
        slug="civic-grievance-assistant",
        order=2,
        name="Civic Grievance Assistant",
        category="Grievance Redressal",
        status="planned",
        summary=(
            "Structured drafting and routing support for municipal, utility, "
            "and public service grievances."
        ),
        capabilities_planned=[
            "Voice-guided issue description capture",
            "Department & category classification",
            "Grievance reference tracking",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
    ServiceModule(
        id="record-and-transaction-verification",
        slug="record-and-transaction-verification",
        order=3,
        name="Record and Transaction Verification",
        category="Verification & Receipts",
        status="planned",
        summary=(
            "Verify official status, receipts, and public record acknowledgements "
            "with clear citizen-friendly explanations."
        ),
        capabilities_planned=[
            "Application receipt verification",
            "Transaction status explanation",
            "Consent-driven record lookup workflows",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
    ServiceModule(
        id="scheme-discovery-and-registration",
        slug="scheme-discovery-and-registration",
        order=4,
        name="Scheme Discovery and Registration",
        category="Welfare & Schemes",
        status="planned",
        summary=(
            "Discover central and state welfare schemes suited to your household "
            "needs and prepare registration steps."
        ),
        capabilities_planned=[
            "Conversational eligibility discovery",
            "Benefit & requirement comparison",
            "Guided registration preparation",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
    ServiceModule(
        id="identity-and-document-manager",
        slug="identity-and-document-manager",
        order=5,
        name="Identity and Document Manager",
        category="Documents & Consent",
        status="planned",
        summary=(
            "Organize document checklists and manage consent-first document "
            "sharing workflows safely."
        ),
        capabilities_planned=[
            "Service-specific document checklists",
            "Consent-first verification prompts",
            "Zero unnecessary retention of sensitive identifiers",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
    ServiceModule(
        id="government-obligations-and-benefits-tracker",
        slug="government-obligations-and-benefits-tracker",
        order=6,
        name="Government Obligations and Benefits Tracker",
        category="Deadlines & Benefits",
        status="planned",
        summary=(
            "Track upcoming renewals, statutory due dates, and recurring "
            "public benefit disbursements in one place."
        ),
        capabilities_planned=[
            "Renewal and compliance reminders",
            "Disbursement schedule overview",
            "Voice-accessible status summaries",
        ],
        supported_languages=_CATALOGUE_LANGUAGE_CODES,
    ),
)


def get_planned_services() -> list[ServiceModule]:
    """Return all six planned JanSahayak service modules in display order."""
    return list(_PLANNED_SERVICES)


def get_service_by_slug(slug: str) -> ServiceModule | None:
    """Find a single planned service module by its slug."""
    for service in _PLANNED_SERVICES:
        if service.slug == slug:
            return service
    return None
