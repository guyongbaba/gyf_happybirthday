$(function(){
    $('#dowebok').fullpage({
        'navigation': true,
        'navigationPosition':"left",
        'navigationColor':['#fff'],
        // 关闭滚动翻页：不从第一屏以外的方式进入，也不响应滚轮/触摸/键盘
        'autoScrolling': true,
        'scrollBar': false,
        // 每次进入一屏后，刷新两个翻屏按钮的显隐
        // 第一屏时隐藏“上一屏”，最后一屏时隐藏“下一屏”
        'afterLoad': function(anchorLink, index){
            var total = $('.fp-section').length;
            var $prev = $('#prevScreenBtn');
            var $next = $('#nextScreenBtn');
            if ($prev.length) {
                if (index <= 1) { $prev.fadeOut(200); } else { $prev.fadeIn(200); }
            }
            if ($next.length) {
                if (index >= total) { $next.fadeOut(200); } else { $next.fadeIn(200); }
            }
        }
    });

    // 只保留手动翻屏入口（左侧圆点 + 页面“下一屏”按钮），
    // 彻底禁用鼠标滚轮 / 触摸滑动 / 键盘上下键翻屏
    $.fn.fullpage.setAllowScrolling(false);
    $.fn.fullpage.setKeyboardScrolling(false);
});