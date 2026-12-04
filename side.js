/* ERAZER MOTD - side menu for the pages sent by the game server
   (/top15, /rankstats, /concurs). The server sends only the data and
   this file writes the same menu as the site, so those pages stay small.
   Plain old JavaScript: it must also run in the Internet Explorer engine (non-steam). */
(function () {
	var c = ' ' + document.body.className + ' ';
	var stats = c.indexOf(' t-top ') >= 0 || c.indexOf(' t-rank ') >= 0;
	var contest = c.indexOf(' t-con ') >= 0;

	// TOP 15 / RANK: on the stats page they switch the tab, elsewhere they go to live.html
	function tab(id, cls, icon, text) {
		var a = stats
			? '<a id="' + id + '" href="#" onclick="document.body.className=\'' + cls + '\';return false">'
			: '<a href="live.html#' + cls.substring(2) + '">';
		return a + '<span>' + icon + '</span> ' + text + '</a>';
	}

	document.write(
		'<a class="logo" href="index.html"></a><div class="name">ERAZER</div>' +
		'<a href="index.html"><span>&#9733;</span> WELCOME</a>' +
		'<a href="vip.html"><span>&#9819;</span> VIP</a>' +
		'<a href="commands.html"><span>&#9000;</span> COMMANDS</a>' +
		'<a href="support.html"><span>&#9829;</span> DONATE</a>' +
		'<div class="lv"><b>&#9679;</b> LIVE</div>' +
		tab('bt', 't-top', '&#9650;', 'TOP 15') +
		tab('br', 't-rank', '&#10022;', 'RANK') +
		(contest
			? '<a class="on" href="#" onclick="return false"><span>&#9872;</span> CONTEST</a>'
			: '<a href="live.html#contest"><span>&#9872;</span> CONTEST</a>') +
		'<div class="ip"><b>CSGO.ERAZER.RO</b><br>81.181.244.36:27015</div>'
	);
})();
