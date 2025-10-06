// Script to check if "ورثة ابو ناصر" owner exists in the system
// This script should be run in the browser console

(function() {
    try {
        // Get owners from localStorage
        const owners = JSON.parse(localStorage.getItem('owners') || '[]');
        
        // Check if "ورثة ابو ناصر" owner exists
        const abuNasserOwner = owners.find(owner => owner.name === 'ورثة ابو ناصر');
        
        if (abuNasserOwner) {
            console.log('المالك "ورثة ابو ناصر" موجود في النظام:');
            console.log(abuNasserOwner);
        } else {
            console.log('المالك "ورثة ابو ناصر" غير موجود في النظام.');
            console.log('لإضافة المالك، اتبع الخطوات التالية:');
            console.log('1. انتقل إلى صفحة "المالكين" في التطبيق');
            console.log('2. انقر على زر "إضافة مالك"');
            console.log('3. املأ البيانات المطلوبة مع وضع "ورثة ابو ناصر" في حقل الاسم');
            console.log('4. احفظ البيانات');
        }
        
        // Show all owners for reference
        console.log('جميع الملاك في النظام:');
        owners.forEach((owner, index) => {
            console.log(`${index + 1}. ${owner.name}`);
        });
    } catch (error) {
        console.error('حدث خطأ أثناء التحقق من بيانات الملاك:', error);
    }
})();