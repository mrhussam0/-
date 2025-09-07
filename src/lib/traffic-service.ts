// This service simulates traffic responses
// In the future, this can be replaced with real API calls to Google Maps or HERE API

// Common Egyptian locations
const locations = [
  'صلاح سالم',
  'كوبري أكتوبر',
  'الدائري',
  'المحور',
  'رمسيس',
  'كورنيش النيل',
  'شارع الهرم',
  'شارع فيصل',
  'المهندسين',
  'مدينة نصر',
  'المعادي',
  'التجمع الخامس',
  'العاشر من رمضان',
  'السادس من أكتوبر',
  'المقطم',
  'حدائق القبة',
  'شبرا',
  'عين شمس',
  'حلوان',
  'المنيل',
  'الزمالك',
  'وسط البلد',
  'جاردن سيتي',
  'الدقي',
  'العجوزة',
  'الجيزة',
  'الشيخ زايد',
]

// Traffic conditions
const trafficConditions = [
  'زحمة شديدة',
  'زحمة متوسطة',
  'زحمة خفيفة',
  'الحركة سلسة',
  'الطريق فاضي',
  'حركة المرور طبيعية',
]

// Reasons for traffic
const trafficReasons = [
  'بسبب حادث',
  'بسبب أعمال صيانة',
  'بسبب مظاهرة',
  'بسبب زيادة عدد السيارات',
  'بسبب سوء الأحوال الجوية',
  'بسبب إشارة المرور',
  'بسبب تكدس السيارات',
  '',
  '',
  '',
]

// Alternative routes
const alternativeRoutes = [
  'يمكنك استخدام طريق [LOCATION1] بدلاً من ذلك',
  'جرب طريق [LOCATION1] هيكون أسرع',
  'أنصحك بطريق [LOCATION1] في الوقت الحالي',
  'طريق [LOCATION1] أو [LOCATION2] هيكونوا أفضل',
  'لو عايز تتجنب الزحمة خد طريق [LOCATION1]',
  'أفضل بديل حالياً هو طريق [LOCATION1]',
]

// Common Egyptian traffic phrases
const commonPhrases = [
  'خد بالك الطريق زحمة شوية',
  'الطريق مش ولا بد',
  'الدنيا زحمة موت',
  'الطريق سالك الحمدلله',
  'الطريق فاضي خالص',
  'في شوية تكدس بس مش مشكلة',
  'الوضع صعب شوية',
  'الطريق بطئ بس ماشي',
  'الحركة بطيئة بس مستمرة',
]

// Get random item from array
function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

// Get random alternative location that's not the same as the input
function getRandomAlternativeLocation(excludeLocation: string): string {
  let alternativeLocation = getRandomItem(locations)
  while (alternativeLocation.includes(excludeLocation) || excludeLocation.includes(alternativeLocation)) {
    alternativeLocation = getRandomItem(locations)
  }
  return alternativeLocation
}

// Extract location from user query
function extractLocation(query: string): string | null {
  const lowerQuery = query.toLowerCase()
  
  for (const location of locations) {
    if (lowerQuery.includes(location.toLowerCase())) {
      return location
    }
  }
  
  return null
}

// Generate traffic response based on user query
export async function getTrafficResponse(query: string): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const lowerQuery = query.toLowerCase()
  
  // Check if it's a general question about traffic
  if (
    lowerQuery.includes('الطريق عامل إيه') ||
    lowerQuery.includes('فيه زحمة') ||
    lowerQuery.includes('المرور') ||
    lowerQuery.includes('الزحمة')
  ) {
    // If no specific location mentioned, give a general response
    const location = extractLocation(query)
    
    if (!location) {
      return 'ممكن تحدد المنطقة اللي عايز تعرف حالة المرور فيها؟'
    }
    
    // Generate response for the specific location
    return generateLocationResponse(location)
  }
  
  // Check if asking for best route
  if (
    lowerQuery.includes('أفضل طريق') ||
    lowerQuery.includes('أسرع طريق') ||
    lowerQuery.includes('أدخل منين') ||
    lowerQuery.includes('أحسن طريق')
  ) {
    // Try to extract source and destination
    const locationMatches = []
    for (const location of locations) {
      if (lowerQuery.includes(location.toLowerCase())) {
        locationMatches.push(location)
      }
    }
    
    if (locationMatches.length >= 2) {
      return generateRouteResponse(locationMatches[0], locationMatches[1])
    } else if (locationMatches.length === 1) {
      return generateLocationResponse(locationMatches[0]) + ' ' + 
        'ممكن تحدد المكان اللي رايحله عشان أقدر أساعدك أكتر؟'
    } else {
      return 'ممكن تحدد المكان اللي انت فيه والمكان اللي عايز تروحه عشان أقدر أساعدك؟'
    }
  }
  
  // Check for specific location
  const location = extractLocation(query)
  
  if (location) {
    return generateLocationResponse(location)
  }
  
  // Default response if no specific query matched
  return 'ممكن توضح سؤالك أكتر؟ أنا بقدر أساعدك في معرفة حالة المرور في أي منطقة في مصر.'
}

// Generate response for a specific location
function generateLocationResponse(location: string): string {
  const condition = getRandomItem(trafficConditions)
  const reason = Math.random() > 0.5 ? getRandomItem(trafficReasons) : ''
  const phrase = Math.random() > 0.7 ? getRandomItem(commonPhrases) : ''
  
  let response = `${location} فيه ${condition} دلوقتي`
  
  if (reason) {
    response += ` ${reason}`
  }
  
  if (phrase) {
    response += `. ${phrase}`
  }
  
  // Add alternative route suggestion if traffic is bad
  if (
    condition === 'زحمة شديدة' ||
    condition === 'زحمة متوسطة'
  ) {
    const alternativeLocation1 = getRandomAlternativeLocation(location)
    const alternativeLocation2 = getRandomAlternativeLocation(location)
    
    let alternativeRoute = getRandomItem(alternativeRoutes)
      .replace('[LOCATION1]', alternativeLocation1)
      .replace('[LOCATION2]', alternativeLocation2)
    
    response += `. ${alternativeRoute}.`
  }
  
  return response
}

// Generate response for route between two locations
function generateRouteResponse(source: string, destination: string): string {
  const condition = getRandomItem(trafficConditions)
  const estimatedTime = Math.floor(Math.random() * 60) + 15 // 15-75 minutes
  
  let response = `الطريق من ${source} إلى ${destination} فيه ${condition} دلوقتي. `
  
  response += `الوقت المتوقع للوصول حوالي ${estimatedTime} دقيقة.`
  
  // If traffic is bad, suggest alternative
  if (
    condition === 'زحمة شديدة' ||
    condition === 'زحمة متوسطة'
  ) {
    const alternativeLocation = getRandomAlternativeLocation(source)
    response += ` أنصحك تاخد طريق ${alternativeLocation} هيكون أسرع.`
  }
  
  return response
}