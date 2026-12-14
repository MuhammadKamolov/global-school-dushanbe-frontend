import { API_URL } from '../config';

export type GradeCode = 'kindergarten' | 'primary' | 'middle' | 'high';

export interface CreateInquiryInput {
    parentName: string;
    /** Номер в формате E.164: «+» и цифры, например +992900000000. */
    phone: string;
    grade: GradeCode;
}

export type InquiryErrorCode = 'validation' | 'rateLimit' | 'unknown';

/** Ошибка отправки заявки. Текст для человека форма берёт из перевода по `code`. */
export class InquiryError extends Error {
    readonly code: InquiryErrorCode;

    constructor(code: InquiryErrorCode, cause?: unknown) {
        super(`create inquiry: ${code}`, { cause });
        this.name = 'InquiryError';
        this.code = code;
    }
}

const REQUEST_TIMEOUT_MS = 10_000;

const codeFromStatus = (status: number): InquiryErrorCode => {
    if (status === 400 || status === 422) return 'validation';
    if (status === 429) return 'rateLimit';
    return 'unknown';
};

export async function createInquiry(input: CreateInquiryInput): Promise<void> {
    // AbortController вместо AbortSignal.timeout: тот не работает в Safari на iOS 15 и старше.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let response: Response;

    try {
        response = await fetch(`${API_URL}/api/v1/inquiries`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                parent_name: input.parentName,
                phone: input.phone,
                child_grade: input.grade,
            }),
            signal: controller.signal,
        });
    } catch (cause) {
        // нет сети, сервер не отвечает или сработал таймаут
        throw new InquiryError('unknown', cause);
    } finally {
        clearTimeout(timer);
    }

    if (!response.ok) {
        throw new InquiryError(codeFromStatus(response.status));
    }
}
