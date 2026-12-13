(function () {
	var FAKEMON = ['chapebaya'];

	function idOf(p) {
		if (!p) return '';
		if (typeof p === 'string') return toID(p);
		if (p.getSpeciesForme) return toID(p.getSpeciesForme());
		return toID(p.speciesForme || p.species || p.id || p.name);
	}
	function isFake(p) { return FAKEMON.indexOf(idOf(p)) >= 0; }
	function file(kind, p) { return 'fakemon/' + kind + '/' + idOf(p) + '.png'; }

	// battle sprites
	var getSpriteData = Dex.getSpriteData;
	Dex.getSpriteData = function (pokemon, isFront, options) {
		var data = getSpriteData.call(this, pokemon, isFront, options);
		if (isFake(pokemon)) {
			data.url = file(isFront ? 'front' : 'back', pokemon);
			data.w = 96;
			data.h = 96;
			data.y = 0;
			data.pixelated = true;
			data.cryurl = '';
		}
		return data;
	};

	// small icons
	var getPokemonIcon = Dex.getPokemonIcon;
	Dex.getPokemonIcon = function (pokemon, facingLeft) {
		if (isFake(pokemon)) {
			var fainted = pokemon.fainted ? ';opacity:.3;filter:grayscale(100%) brightness(.5)' : '';
			return 'background:transparent url(' + file('icon', pokemon) + ') no-repeat center' + fainted;
		}
		return getPokemonIcon.call(this, pokemon, facingLeft);
	};

	// teambuilder portrait
	var getTeambuilderSpriteData = Dex.getTeambuilderSpriteData;
	Dex.getTeambuilderSpriteData = function (pokemon, dex) {
		if (isFake(pokemon)) {
			return { spriteDir: 'fakemon/front', spriteid: idOf(pokemon), x: 10, y: 5, pixelated: true };
		}
		return getTeambuilderSpriteData.call(this, pokemon, dex);
	};
	var getTeambuilderSprite = Dex.getTeambuilderSprite;
	Dex.getTeambuilderSprite = function (pokemon, dex, xOffset, yOffset) {
		if (isFake(pokemon)) {
			return 'background-image:url(' + file('front', pokemon) + ');background-position:' +
				(10 + (xOffset || 0)) + 'px ' + (5 + (yOffset || 0)) + 'px;background-repeat:no-repeat';
		}
		return getTeambuilderSprite.call(this, pokemon, dex, xOffset, yOffset);
	};

	// LOCAL PLAY ONLY: pick a name without the official login server
	PS.user.changeName = function (name) {
		name = this.validateName(name);
		if (!toID(name)) return;
		PS.send('/trn ' + name + ',0,');
		this.update({ success: true });
	};
})();