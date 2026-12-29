// The six portraits rendered from our models share a transparent 3 x 2 atlas.
globalThis.face=(pet,size=44)=>'<span aria-hidden="true" class="portrait" style="--sz:'+size+'px;background-position:'+((pet-1)%3)*50+'% '+(pet>3?100:0)+'%"></span>';
