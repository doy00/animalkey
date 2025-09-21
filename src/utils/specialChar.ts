// utils/specialCharUtils.ts

export const specialChar = {
  /**
   * 깨지기 쉬운 문자를 안전한 대체 문자로 변환
   * 주로 반각 카타카나를 전각이나 유사 문자로 변경
   */
  toSafeAlternatives(text: string): string {
    // 반각 카타카나 → 전각/유사 문자 매핑
    const charMap: Record<string, string> = {
      '･': '・',   // 반각 중점 → 전각 중점
      'ﾟ': '゜',   // 반각 마루 → 전각 마루
      '｡': '。',   // 반각 마침표 → 전각 마침표
      'ｰ': 'ー',   // 반각 장음 → 전각 장음
      '､': '、',   // 반각 쉼표 → 전각 쉼표
      '｢': '「',   // 반각 괄호 → 전각 괄호
      '｣': '」',   // 반각 괄호 → 전각 괄호
    };

    // 각 문자를 안전한 버전으로 교체
    let result = text;
    for (const [unsafe, safe] of Object.entries(charMap)) {
      result = result.replace(new RegExp(unsafe, 'g'), safe);
    }

    return result;
  },

  /**
   * ASCII 유사 문자로 변환 (가장 호환성 높음)
   */
  toAsciiSimilar(text: string): string {
    const asciiMap: Record<string, string> = {
      '･': '·',    // 중점 → 가운뎃점
      'ﾟ': '°',    // 마루 → 도 기호
      '｡': '.',    // 마침표
      'ｰ': '-',    // 장음 → 하이픈
      '～': '~',    // 물결
      '✧': '*',    // 별 → 별표
      '★': '*',    // 채운 별 → 별표
      '☆': '*',    // 빈 별 → 별표
    };

    let result = text;
    for (const [char, ascii] of Object.entries(asciiMap)) {
      result = result.replace(new RegExp(char, 'g'), ascii);
    }

    return result;
  },

  /**
   * 클립보드 복사용 원본 유지, 화면 표시용만 변환
   */
  prepareForDisplay(text: string): string {
    // 날개 카테고리의 특수문자만 변환
    if (text.includes('･') || text.includes('ﾟ')) {
      return this.toSafeAlternatives(text);
    }
    return text;
  },

  /**
   * HTML 엔티티로 변환 (웹 환경에서 가장 안전)
   */
  toHtmlEntities(text: string): string {
    const entities: Record<string, string> = {
      '･': '&#12539;',   // 반각 카타카나 중점
      'ﾟ': '&#65439;',   // 반각 카타카나 작은 마루
      '✧': '&#10023;',   // 4각 별
      '★': '&#9733;',    // 채운 별
      '☆': '&#9734;',    // 빈 별
      '♡': '&#9825;',    // 빈 하트
      '♥': '&#9829;',    // 채운 하트
    };

    return text.replace(/[･ﾟ✧★☆♡♥]/g, char => entities[char] || char);
  }
};